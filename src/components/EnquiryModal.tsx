import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  X,
} from 'lucide-react';
import {
  BUSINESS_WHATSAPP_DISPLAY,
  BUSINESS_WHATSAPP_INTL,
  LAUNDRY_SERVICES,
} from '../data/laundryData';
import { WhatsAppLogoIcon } from './FloatingEnquiryButton';

interface EnquiryModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  service?: string;
  pickupAddress?: string;
}

type LocationStatus = 'idle' | 'loading' | 'success' | 'error';

export function EnquiryModal({ isOpen, initialService, onClose }: EnquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedService, setSelectedService] = useState(
    initialService || LAUNDRY_SERVICES[0].name
  );
  const [pickupAddress, setPickupAddress] = useState('');
  const [additionalMessage, setAdditionalMessage] = useState('');

  const [locationStatus, setLocationStatus] = useState<LocationStatus>('idle');
  const [locationMessage, setLocationMessage] = useState('');
  const [mapsLink, setMapsLink] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState('');

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCaptureLocation = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setLocationStatus('error');
      setLocationMessage(
        'Location is not supported by this browser. Please enter your pickup address manually below.'
      );
      return;
    }

    setLocationStatus('loading');
    setLocationMessage('Requesting your current location...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(6));
        const lng = Number(position.coords.longitude.toFixed(6));
        const generatedLink = `https://www.google.com/maps?q=${lat},${lng}`;

        setMapsLink(generatedLink);
        setLocationStatus('success');
        setLocationMessage('Location captured successfully');
        setErrors((prev) => ({ ...prev, pickupAddress: undefined }));
      },
      (err) => {
        setLocationStatus('error');
        if (err.code === err.PERMISSION_DENIED) {
          setLocationMessage(
            'Location permission denied. Please enter your pickup address manually below.'
          );
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setLocationMessage(
            'Current location unavailable. Please enter your pickup address manually below.'
          );
        } else {
          setLocationMessage(
            'Unable to fetch location in time. Please enter your pickup address manually below.'
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0,
      }
    );
  };

  const handleClearLocation = () => {
    setMapsLink('');
    setLocationStatus('idle');
    setLocationMessage('');
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = mobileNumber.replace(/\D/g, '');

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!selectedService) {
      nextErrors.service = 'Please select a laundry service.';
    }

    if (!pickupAddress.trim() && !mapsLink) {
      nextErrors.pickupAddress =
        'Enter your pickup address or click "Share My Current Location" above.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const cleanName = fullName.trim();
    const cleanPhone = mobileNumber.trim();
    const addressLine = pickupAddress.trim()
      ? pickupAddress.trim()
      : mapsLink
        ? 'Shared via live GPS location link below'
        : 'Not provided';
    const messageLine = additionalMessage.trim() || 'None';
    const locationLine = mapsLink || 'Not shared (see Pickup Address above)';

    const formattedText = [
      'Hello Pick My Laundry!',
      '',
      'I would like to book your laundry service.',
      '',
      'Customer Details:',
      `Name: ${cleanName}`,
      `Mobile Number: ${cleanPhone}`,
      `Service Required: ${selectedService}`,
      `Pickup Address: ${addressLine}`,
      `Additional Requirements: ${messageLine}`,
      '',
      "Customer's Current Location:",
      locationLine,
      '',
      'Please contact me regarding pickup and delivery.',
      '',
      'Thank you!',
    ].join('\n');

    const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP_INTL}?text=${encodeURIComponent(
      formattedText
    )}`;

    setPreparedWhatsappUrl(whatsappUrl);

    // Open WhatsApp Click-to-Chat in a new tab via anchor element
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="enquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06183D]/55 p-3 backdrop-blur-xs sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            key="enquiry-panel"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="animated-border-track relative max-h-[92vh] w-full max-w-xl rounded-3xl p-[2.5px] shadow-[0_24px_64px_-12px_rgba(2,132,199,0.5)]"
          >
            <div aria-hidden="true" className="animated-border-beam" />

            <div className="relative z-10 flex max-h-[calc(92vh-5px)] flex-col overflow-hidden rounded-[22px] bg-white">
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-sky-100 bg-gradient-to-r from-[#F4F9FF] to-white px-5 py-4 sm:px-7 sm:py-5">
                <div>
                  <p className="text-xs font-semibold text-[#0077CC]">
                    Pick My Laundry · Free Pickup within 5 KM
                  </p>
                  <h2
                    id="enquiry-modal-title"
                    className="font-display mt-1 text-xl font-extrabold text-[#08245B] sm:text-2xl"
                  >
                    Book Pickup &amp; Service Enquiry
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close enquiry form"
                  className="inline-flex min-h-[40px] min-w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-sky-100 bg-white text-slate-600 transition-colors hover:border-sky-300 hover:text-[#08245B]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Form Body */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
              >
                {/* Customer Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-semibold text-[#08245B]"
                  >
                    Customer Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FAFCFF] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-3 ${
                      errors.fullName
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-sky-200 focus:border-[#0077CC] focus:ring-sky-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number & Laundry Service */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-mobile"
                      className="block text-sm font-semibold text-[#08245B]"
                    >
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="enquiry-mobile"
                      type="tel"
                      required
                      inputMode="tel"
                      value={mobileNumber}
                      onChange={(e) => {
                        setMobileNumber(e.target.value);
                        if (errors.mobileNumber) {
                          setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
                        }
                      }}
                      placeholder="10-digit mobile number"
                      className={`mt-1.5 w-full rounded-xl border bg-[#FAFCFF] px-4 py-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-3 ${
                        errors.mobileNumber
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                          : 'border-sky-200 focus:border-[#0077CC] focus:ring-sky-100'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.mobileNumber}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-semibold text-[#08245B]"
                    >
                      Select Laundry Service <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      required
                      value={selectedService}
                      onChange={(e) => {
                        setSelectedService(e.target.value);
                        if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      className={`mt-1.5 w-full rounded-xl border bg-[#FAFCFF] px-4 py-3 text-sm text-slate-900 transition-all focus:bg-white focus:outline-none focus:ring-3 ${
                        errors.service
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                          : 'border-sky-200 focus:border-[#0077CC] focus:ring-sky-100'
                      }`}
                    >
                      {LAUNDRY_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.name}>
                          {svc.name}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Current Location Sharing Box */}
                <div className="rounded-2xl border border-sky-200 bg-[#F4F9FF] p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-sm font-semibold text-[#08245B]">
                        Current Location Sharing
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Captured only when you click the button below for faster doorstep pickup.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCaptureLocation}
                      disabled={locationStatus === 'loading'}
                      className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0077CC] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-[#08245B] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {locationStatus === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Locating...</span>
                        </>
                      ) : (
                        <>
                          <Navigation className="h-4 w-4" aria-hidden="true" />
                          <span>Share My Current Location</span>
                        </>
                      )}
                    </button>
                  </div>

                  {locationStatus === 'success' && (
                    <div className="mt-3 flex flex-col gap-2 rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{locationMessage}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <a
                          href={mapsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#0077CC] hover:underline"
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Preview Map Link</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleClearLocation}
                          className="cursor-pointer font-medium text-slate-500 hover:text-slate-800"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  )}

                  {locationStatus === 'error' && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                      <span>{locationMessage}</span>
                    </div>
                  )}
                </div>

                {/* Pickup Address */}
                <div>
                  <label
                    htmlFor="enquiry-address"
                    className="block text-sm font-semibold text-[#08245B]"
                  >
                    Pickup Address{' '}
                    <span className="font-normal text-slate-500">
                      {mapsLink ? '(Optional — location captured)' : '(or share location above)'}
                    </span>
                  </label>
                  <input
                    id="enquiry-address"
                    type="text"
                    value={pickupAddress}
                    onChange={(e) => {
                      setPickupAddress(e.target.value);
                      if (errors.pickupAddress) {
                        setErrors((prev) => ({ ...prev, pickupAddress: undefined }));
                      }
                    }}
                    placeholder="House / Flat No., Street, Landmark"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FAFCFF] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-3 ${
                      errors.pickupAddress
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-sky-200 focus:border-[#0077CC] focus:ring-sky-100'
                    }`}
                  />
                  {errors.pickupAddress && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.pickupAddress}</span>
                    </p>
                  )}
                </div>

                {/* Additional Requirements / Message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#08245B]"
                  >
                    Additional Requirements / Message{' '}
                    <span className="font-normal text-slate-500">(Optional)</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={additionalMessage}
                    onChange={(e) => setAdditionalMessage(e.target.value)}
                    placeholder="Preferred pickup time, stain notes, or garment count"
                    className="mt-1.5 w-full rounded-xl border border-sky-200 bg-[#FAFCFF] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#0077CC] focus:bg-white focus:outline-none focus:ring-3 focus:ring-sky-100"
                  />
                </div>

                {/* Honest Post-Click State with Direct Click-to-Chat Fallback Link */}
                {preparedWhatsappUrl && (
                  <div className="rounded-xl border border-sky-200 bg-[#F4F9FF] p-3.5 text-xs text-[#08245B]">
                    <p className="font-semibold">
                      Opening WhatsApp for Pick My Laundry ({BUSINESS_WHATSAPP_DISPLAY}).
                    </p>
                    <p className="mt-1 text-slate-600">
                      Review the pre-filled details in WhatsApp and tap Send to complete your
                      enquiry.
                    </p>
                    <a
                      href={preparedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#0077CC] underline-offset-4 hover:underline"
                    >
                      <span>Open WhatsApp Chat Now</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#08245B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#0077CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <WhatsAppLogoIcon className="h-5 w-5 shrink-0" />
                    <span>Send Enquiry on WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
