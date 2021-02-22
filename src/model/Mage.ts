import Player from './Player';

export default class Mage extends Player {

    constructor(name: string) {
        super(name);
    }

    isMage(): boolean {
        return true;
    }
}