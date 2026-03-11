import { User } from "./user";

export enum AccountType { 
    SAVING_ACCOUNT, CURRENT_ACCOUNT ,CHECKING_ACCOUNT ,FIXED_ACCOUNT
}
export enum AccountStatus { 
    ACTIVE, INACTIVE
}
export interface Account {
    accountId? : string 
    currency : string 
    accountType : AccountType
    balance : number
    createdAt? : Date 
    status : AccountStatus

    user : User
}
