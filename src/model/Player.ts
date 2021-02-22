export default class Player {
    private _name?: string;

    static empty(): Player {
        return new Player("");
    }

    constructor(name: string) {
        this._name = name;
    }

    get name(): string {
        return this._name || "";
    }

    set name(name: string) {
        this._name = name;
    }

    isNemesis(): boolean {
        return false;
    }

    isMage(): boolean {
        return false;
    }
}