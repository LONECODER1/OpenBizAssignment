import React, { useState } from 'react';

const CombinedVerificationForm = () => {
  const [aadhaarData, setAadhaarData] = useState({
    aadhaarNumber: '',
    entrepreneurName: '',
    consent: false
  });

  const [panData, setPanData] = useState({
    organizationType: '',
    panNumber: '',
    panHolderName: '',
    dateOfBirth: '',
    consentGiven: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [showPanSection, setShowPanSection] = useState(false);

  const handleAadhaarInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setAadhaarData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePanInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPanData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateAadhaarForm = () => {
    const newErrors = {};

    if (!aadhaarData.aadhaarNumber) {
      newErrors.aadhaarNumber = 'Aadhaar number is required';
    } else if (!/^\d{12}$/.test(aadhaarData.aadhaarNumber)) {
      newErrors.aadhaarNumber = 'Please enter a valid 12-digit Aadhaar number';
    }

    if (!aadhaarData.entrepreneurName.trim()) {
      newErrors.entrepreneurName = 'Entrepreneur name is required';
    }

    if (!aadhaarData.consent) {
      newErrors.consent = 'Please provide consent to proceed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePanForm = () => {
    const newErrors = {};

    if (!panData.organizationType) {
      newErrors.organizationType = 'Please select organization type';
    }

    if (!panData.panNumber) {
      newErrors.panNumber = 'PAN number is required';
    } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panData.panNumber)) {
      newErrors.panNumber = 'Please enter a valid PAN number (e.g., ABCDE1234F)';
    }

    if (!panData.panHolderName.trim()) {
      newErrors.panHolderName = 'PAN holder name is required';
    }

    if (!panData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!panData.consentGiven) {
      newErrors.consentGiven = 'Please provide consent to proceed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOtpGeneration = async () => {
    if (!validateAadhaarForm()) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setOtpSent(true);

    } catch (error) {
      console.error(error);
      alert('Error generating OTP or saving data. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpValidation = () => {
    if (!/^\d{6}$/.test(otpCode)) {
      alert('Please enter a valid 6-digit OTP.');
      return;
    }
    console.log(`Validating OTP ${otpCode} for Aadhaar ${aadhaarData.aadhaarNumber}`);
    alert('Aadhaar verified successfully!');
    setShowPanSection(true);
  };

  const handlePanSubmit = async () => {
    if (!validatePanForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('PAN validation completed successfully! Registration process complete.');
    } catch (error) {
      alert('Error validating PAN. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatAadhaarNumber = (value) => {
    return value.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const handleAadhaarChange = (e) => {
    const formatted = formatAadhaarNumber(e.target.value);
    setAadhaarData(prev => ({
      ...prev,
      aadhaarNumber: formatted.replace(/\s/g, '')
    }));

    if (errors.aadhaarNumber) {
      setErrors(prev => ({ ...prev, aadhaarNumber: '' }));
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtpCode(value);
  };

  const handlePanChange = (e) => {
    const value = e.target.value.toUpperCase();
    setPanData(prev => ({
      ...prev,
      panNumber: value
    }));

    if (errors.panNumber) {
      setErrors(prev => ({
        ...prev,
        panNumber: ''
      }));
    }
  };

  const organizationTypes = [
    { value: '', label: 'Type of Organisation / संगठन के प्रकार' },
    { value: 'proprietorship', label: 'Proprietorship / स्वामित्व' },
    { value: 'partnership', label: 'Partnership / साझेदारी' },
    { value: 'private_limited', label: 'Private Limited / प्राइवेट लिमिटेड' },
    { value: 'public_limited', label: 'Public Limited / पब्लिक लिमिटेड' },
    { value: 'llp', label: 'Limited Liability Partnership / सीमित देयता भागीदारी' },
    { value: 'trust', label: 'Trust / ट्रस्ट' },
    { value: 'society', label: 'Society / सोसायटी' },
    { value: 'others', label: 'Others / अन्य' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-5xl space-y-6">
        {/* Aadhaar Verification Section */}
        <div className="bg-white shadow-md border border-gray-300 overflow-hidden">
          <div className="bg-blue-500 text-white px-6 py-3">
            <h2 className="text-base font-medium">Aadhaar Verification With OTP</h2>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-800">
                  1. Aadhaar Number/ आधार संख्या
                </label>
                <input
                  type="text"
                  name="aadhaarNumber"
                  id='aadhaarNumber'
                  value={formatAadhaarNumber(aadhaarData.aadhaarNumber)}
                  onChange={handleAadhaarChange}
                  placeholder="Your Aadhaar No"
                  disabled={otpSent}
                  className={`w-full px-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:outline-none transition-colors ${errors.aadhaarNumber
                    ? 'border-red-300 focus:border-red-500'
                    : 'border-gray-300 focus:border-blue-500'
                    } ${otpSent ? 'cursor-not-allowed bg-gray-200' : ''}`}
                  maxLength="14"
                />
                {errors.aadhaarNumber && (
                  <p className="text-red-500 text-xs mt-1">{errors.aadhaarNumber}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-800">
                  2. Name of Entrepreneur / उधमी का नाम
                </label>
                <input
                  type="text"
                  name="entrepreneurName"
                  id="entrepreneurName"
                  value={aadhaarData.entrepreneurName}
                  onChange={handleAadhaarInputChange}
                  placeholder="Name as per Aadhaar"
                  disabled={otpSent}
                  className={`w-full px-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:outline-none transition-colors ${errors.entrepreneurName
                    ? 'border-red-300 focus:border-red-500'
                    : 'border-gray-300 focus:border-blue-500'
                    } ${otpSent ? 'cursor-not-allowed bg-gray-200' : ''}`}
                />
                {errors.entrepreneurName && (
                  <p className="text-red-500 text-xs mt-1">{errors.entrepreneurName}</p>
                )}
              </div>
            </div>

            <div className="border border-gray-300 p-4 bg-gray-50">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  checked={aadhaarData.consent}
                  onChange={handleAadhaarInputChange}
                  disabled={otpSent}
                  className={`mt-1 w-4 h-4 text-blue-600 border-gray-400 rounded focus:ring-blue-500 flex-shrink-0 ${otpSent ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                />
                <label htmlFor="consent" className="text-sm text-gray-800 leading-relaxed cursor-pointer">
                  I, the holder of the above Aadhaar, hereby give my consent to Ministry of MSME, Government of India, for using my Aadhaar number as alloted by UIDAI for Udyam Registration. NIC / Ministry of MSME, Government of India, have informed me that my aadhaar data will not be stored/shared. / मैं, आधार धारक, इस प्रकार उद्यम पंजीकरण के लिए यूआईडीएआई के साथ अपने आधार संख्या का उपयोग करने के लिए सूचना0म0उ0 मंत्रालय, भारत सरकार को अपनी सहमति देता हूँ। एनआईसी / सूचना0म0उ0 मंत्रालय, भारत सरकार ने मुझे सूचित किया है कि मेरा आधार डेटा संग्रहीत / साझा नहीं किया जाएगा।
                </label>
              </div>
              {errors.consent && (
                <p className="text-red-500 text-xs mt-2 ml-7">{errors.consent}</p>
              )}
            </div>

            {!otpSent ? (
              <div className="flex justify-start">
                <button
                  onClick={handleOtpGeneration}
                  disabled={isSubmitting}
                  id='verifyButton'
                  className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${isSubmitting
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white shadow-sm hover:shadow-md'
                    }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    'Validate & Generate OTP'
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-4 border-t border-gray-200 pt-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-800">
                    *Enter One Time Password(OTP) Code
                  </label>
                  <input
                    type="text"
                    name="otpCode"
                    value={otpCode}
                    onChange={handleOtpChange}
                    placeholder="OTP code"
                    className="w-full max-w-xs px-3 py-2 border rounded-md text-sm border-gray-300 focus:border-blue-500 focus:outline-none bg-white"
                    maxLength="6"
                  />
                  <p className="text-xs text-gray-600 mt-1">
                    OTP has been sent to ******{aadhaarData.aadhaarNumber.slice(-4)}.
                  </p>
                </div>
                <button
                  onClick={handleOtpValidation}
                  disabled={!otpCode || otpCode.length !== 6}
                  className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${!otpCode || otpCode.length !== 6
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white shadow-sm hover:shadow-md'
                    }`}
                >
                  Validate
                </button>
              </div>
            )}
          </div>
        </div>

        {/* PAN Verification Section - Shows after OTP validation */}
        {showPanSection && (
          <div className="bg-white shadow-md border border-gray-300 overflow-hidden">
            <div className="bg-green-500 text-white px-6 py-3">
              <h2 className="text-base font-medium">PAN Verification</h2>
            </div>

            <div className="p-6 space-y-6">
              {/* First Row - Organization Type & PAN Number */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Organization Type */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-800">
                    3. Type of Organisation / संगठन के प्रकार
                  </label>
                  <select
                    name="organizationType"
                    value={panData.organizationType}
                    onChange={handlePanInputChange}
                    className={`w-full px-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:outline-none transition-colors ${errors.organizationType
                      ? 'border-red-300 focus:border-red-500'
                      : 'border-gray-300 focus:border-blue-500'
                      }`}
                  >
                    {organizationTypes.map((type) => (
                      <option key={type.value} value={type.value} className="text-gray-700">
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {errors.organizationType && (
                    <p className="text-red-500 text-xs mt-1">{errors.organizationType}</p>
                  )}
                </div>

                {/* PAN Number */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-800">
                    4.1 PAN / पैन
                  </label>
                  <input
                    type="text"
                    id='panNo'
                    name="panNumber"
                    value={panData.panNumber}
                    onChange={handlePanChange}
                    placeholder="ENTER PAN NUMBER"
                    className={`w-full px-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:outline-none transition-colors uppercase ${errors.panNumber
                      ? 'border-red-300 focus:border-red-500'
                      : 'border-gray-300 focus:border-blue-500'
                      }`}
                    maxLength="10"
                  />
                  {errors.panNumber && (
                    <p className="text-red-500 text-xs mt-1">{errors.panNumber}</p>
                  )}
                </div>
              </div>

              {/* Second Row - PAN Holder Name & Date of Birth */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* PAN Holder Name */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-800">
                    4.1.1 Name of PAN Holder / पैन धारक का नाम
                  </label>
                  <input
                    type="text"
                    id='panHolderName'
                    name="panHolderName"
                    value={panData.panHolderName}
                    onChange={handlePanInputChange}
                    placeholder="Name as per PAN"
                    className={`w-full px-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:outline-none transition-colors ${errors.panHolderName
                      ? 'border-red-300 focus:border-red-500'
                      : 'border-gray-300 focus:border-blue-500'
                      }`}
                  />
                  {errors.panHolderName && (
                    <p className="text-red-500 text-xs mt-1">{errors.panHolderName}</p>
                  )}
                </div>

                {/* Date of Birth */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-800">
                    4.1.2 DOB or DOI as per PAN / पैन के अनुसार जन्म तिथि या निगमन तिथि
                  </label>
                  <input
                    type="text"
                    name="dateOfBirth"
                    id='dobOrDoi'
                    value={panData.dateOfBirth}
                    onChange={handlePanInputChange}
                    placeholder="DD/MM/YYYY"
                    className={`w-full px-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:outline-none transition-colors ${errors.dateOfBirth
                      ? 'border-red-300 focus:border-red-500'
                      : 'border-gray-300 focus:border-blue-500'
                      }`}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>
                  )}
                </div>
              </div>

              {/* PAN Consent Section */}
              <div className="border border-gray-300 p-4 bg-gray-50">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="panConsent"
                    name="consentGiven"
                    checked={panData.consentGiven}
                    onChange={handlePanInputChange}
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-400 rounded focus:ring-blue-500 cursor-pointer flex-shrink-0"
                  />
                  <label htmlFor="panConsent" className="text-sm leading-relaxed cursor-pointer">
                    I, the holder of the above PAN, hereby give my consent to Ministry of MSME, Government of India, for using my data/ information available in the Income Tax Returns filed by me, and also the same available in the GST Returns and also from other Government organisations, for MSME classification and other official purposes, in pursuance of the MSMED Act, 2006.
                  </label>
                </div>
                {errors.consentGiven && (
                  <p className="text-red-500 text-xs mt-2 ml-7">{errors.consentGiven}</p>
                )}
              </div>

              {/* PAN Submit Button */}
              <div className="flex justify-start">
                <button
                  onClick={handlePanSubmit}
                  disabled={isSubmitting}
                  className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${isSubmitting
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white shadow-sm hover:shadow-md'
                    }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Validating...</span>
                    </div>
                  ) : (
                    'PAN Validate'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CombinedVerificationForm;