import Player from './Player';

export default class Nemesis extends Player {

    constructor(name: string) {
        super(name);
    }

    isNemesis(): boolean {
        return true;
    }
}