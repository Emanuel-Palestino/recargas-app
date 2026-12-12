import {
    ContactNotSelectedError,
    ContactsPermissionDeniedError,
    SelectedContactHasNoPhoneNumbersError,
} from "@/types/errors";
import { sanitizePhoneNumber } from "@/utils";
import {
    PermissionStatus,
    Contact,
    requestPermissionsAsync,
    getPermissionsAsync,
} from "expo-contacts";

const ensureContactsPermission = async () => {
    const status = await getPermissionsAsync();

    if (status.status === PermissionStatus.GRANTED) {
        return;
    }

    if (status.status === PermissionStatus.DENIED) {
        throw new ContactsPermissionDeniedError("Permission to access contacts was denied.");
    }

    if (!status.canAskAgain) {
        throw new ContactsPermissionDeniedError(
            "Permission to access contacts was denied and cannot be requested again.",
        );
    }

    const response = await requestPermissionsAsync();

    if (response.status !== PermissionStatus.GRANTED) {
        throw new ContactsPermissionDeniedError("Permission to access contacts was denied.");
    }
};

export function useContacts() {
    const selectContact = async () => {
        await ensureContactsPermission();

        const contact = await Contact.presentPicker();

        if (!contact) {
            throw new ContactNotSelectedError("No contact was selected.");
        }

        const phones = await contact.getPhones();

        if (phones.length === 0) {
            throw new SelectedContactHasNoPhoneNumbersError(
                "The selected contact has no phone numbers.",
            );
        }

        const primaryPhoneNumber = phones[0].number;

        if (!primaryPhoneNumber) {
            throw new SelectedContactHasNoPhoneNumbersError(
                "The selected contact has no primary phone number or has multiple phone numbers.",
            );
        }

        const sanitizedPhoneNumber = sanitizePhoneNumber(primaryPhoneNumber);

        return sanitizedPhoneNumber;
    };

    return {
        selectContact,
    };
}
