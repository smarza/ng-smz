
export function compareInsensitive(str1: string, str2: string): boolean {
    return str1?.toLocaleLowerCase() === str2?.toLocaleLowerCase();
}
