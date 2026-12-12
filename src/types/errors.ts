export class UsernameNotFoundError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "UsernameNotFoundError";
    }
}

export class InvalidUsernameError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InvalidUsernameError";
    }
}

export class ContactsPermissionDeniedError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ContactsPermissionDeniedError";
    }
}

export class SelectedContactHasNoPhoneNumbersError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "SelectedContactHasNoPhoneNumbersError";
    }
}

export class ContactNotSelectedError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ContactNotSelectedError";
    }
}
