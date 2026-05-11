import { log } from "../utils/logger.js";

class CommandCentre {
    registerRunway(runway) {
        this.runway = runway;
    }

    registerAircraft(aircraft) {
        this.aircraft = aircraft;
    }

    requestLanding(aircraft) {
        log(`🛬 ${aircraft.name} запитує посадку`);

        if (!this.runway.isBusy) {
            this.runway.land(aircraft);
        } else {
            log("⛔ Злітна смуга зайнята");
        }
    }
}

class Runway {
    constructor(mediator) {
        this.mediator = mediator;
        this.isBusy = false;
    }

    land(aircraft) {
        this.isBusy = true;
        log(`🟢 ${aircraft.name} сідає`);
    }

    free() {
        this.isBusy = false;
        log("🟡 Злітна смуга вільна");
    }
}

class Aircraft {
    constructor(name, mediator) {
        this.name = name;
        this.mediator = mediator;
    }

    land() {
        this.mediator.requestLanding(this);
    }
}

export function runMediator() {
    const centre = new CommandCentre();

    const runway = new Runway(centre);
    const plane1 = new Aircraft("Boeing 737", centre);
    const plane2 = new Aircraft("Airbus A320", centre);

    centre.registerRunway(runway);

    plane1.land();
    plane2.land();

    runway.free();

    plane2.land();
}