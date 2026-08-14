/**
 * Detects if the current user agent belongs to a mobile device.
 * @returns {boolean} True if mobile, false if desktop.
 */
export const checkIsMobileDevice = () => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    // Comprehensive regex pattern checking for mobile operating systems and hardware
    const mobileRegex = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;

    return mobileRegex.test(userAgent);
};
