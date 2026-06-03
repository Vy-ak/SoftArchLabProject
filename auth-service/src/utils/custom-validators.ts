import {
    ValidatorConstraint,
    ValidatorConstraintInterface,
    ValidationArguments,
    registerDecorator,
    ValidationOptions,
    IsStrongPassword,
} from 'class-validator';

@ValidatorConstraint({ name: 'isCustomEmail', async: false})
export class IsCustomerEmailConstraint implements ValidatorConstraintInterface {
    validate(email: String, args: ValidationArguments){
        if(typeof email !== 'string') return false;

        const atSplit = email.split('@');
        if(atSplit.length !== 2) return false;

        if(!email.includes('.')) return false;

        if(email.includes('@.') || email.includes('.@')) return false;

        return true;
    }
    defaultMessage(validationArguments?: ValidationArguments): string {
        return 'Email tidak valid';
    }
}

export function IsCustomerEmail(validationOptions?: ValidationOptions){
    return function(object: Object, propertyName: string){
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsCustomerEmailConstraint,
        });
    };
}

@ValidatorConstraint({ name: 'IsStrongPasswordNoRegex', async: false})
export class IsStrongPasswordConstraint implements ValidatorConstraintInterface {
    validate(password: String, args: ValidationArguments){
        if(typeof password !== 'string') return false;

        let hasUpperCase = false;
        let hasLowerCase = false;
        let hasNumber = false;
        let hasSpecial = false;

        for(let i = 0; i < password.length; i++){
            const char = password[i];
            if(char >= 'A' && char <= 'Z') hasUpperCase = true;
            else if(char >= 'a' && char <= 'z') hasLowerCase = true;
            else if(char >= '0' && char <= '9') hasNumber = true;
            else hasSpecial = true;
        }

        return hasUpperCase && hasLowerCase && hasNumber && hasSpecial && password.length >= 8 && password.length <= 40;
    }
    defaultMessage(validationArguments?: ValidationArguments): string {
        return 'Password harus memiliki 8 hingga 40 karakter, termasuk huruf besar, huruf kecil, angka, dan karakter spesial';
    }
}

export function IsStrongPasswordNoRegex(validationOptions?: ValidationOptions){
    return function(object: Object, propertyName: string){
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsStrongPasswordConstraint,
        });
    };
}