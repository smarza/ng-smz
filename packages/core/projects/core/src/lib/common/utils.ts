
export function compareInsensitive(str1: string, str2: string): boolean {
    return str1?.toLocaleLowerCase() === str2?.toLocaleLowerCase();
}

/*
    Checks if a string is null, undefined or empty
*/
export function isEmpty(str: string): boolean {
    return (!str || 0 === str.length);
}