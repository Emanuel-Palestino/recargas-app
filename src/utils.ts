export const formatDate = (
    date: Date,
    includeTime: boolean = false,
    short: boolean = false,
): string => {
    const options: Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "short",
        day: "2-digit",
    };
    if (short) {
        options.year = "2-digit";
    } else {
        options.weekday = "short";
    }

    if (includeTime) {
        options.hour = "2-digit";
        options.minute = "2-digit";
    }

    return date.toLocaleDateString("es-MX", options);
};

export const sanitizePhoneNumber = (phoneNumber: string) => {
    const onlyDigits = phoneNumber.replace(/\D/g, "");
    const noCountryCodeNumber = onlyDigits.startsWith("52") ? onlyDigits.slice(2) : onlyDigits;
    return noCountryCodeNumber;
};

export const formatPhoneNumber = (phoneNumber: string) => {
    if (phoneNumber.length === 10) {
        if (
            phoneNumber.startsWith("33") ||
            phoneNumber.startsWith("55") ||
            phoneNumber.startsWith("56") ||
            phoneNumber.startsWith("81")
        ) {
            const areaCode = phoneNumber.substring(0, 2);
            const firstPart = phoneNumber.substring(2, 6);
            const secondPart = phoneNumber.substring(6, 10);
            return `${areaCode} ${firstPart} ${secondPart}`;
        }

        const areaCode = phoneNumber.substring(0, 3);
        const firstPart = phoneNumber.substring(3, 6);
        const secondPart = phoneNumber.substring(6, 10);
        return `${areaCode} ${firstPart} ${secondPart}`;
    }
};
