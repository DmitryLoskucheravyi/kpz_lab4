import { log } from "../utils/logger.js";

class SupportHandler {
    setNext(handler) {
        this.next = handler;
        return handler;
    }

    handle(issue) {
        if (this.next) return this.next.handle(issue);

        log("❌ Ніхто не зміг допомогти. Перезапуск меню...\n");
        return false;
    }
}

// L1
class BasicSupport extends SupportHandler {
    handle(issue) {
        log("L1: Базова підтримка");

        if (issue === "password") {
            log("✔ вирішено на L1\n");
            return true;
        }

        return super.handle(issue);
    }
}

// L2
class TechSupport extends SupportHandler {
    handle(issue) {
        log("L2: Технічна підтримка");

        if (issue === "internet") {
            log("✔ вирішено на L2\n");
            return true;
        }

        return super.handle(issue);
    }
}

// L3
class AdvancedSupport extends SupportHandler {
    handle(issue) {
        log("L3: Старший інженер");

        if (issue === "hardware") {
            log("✔ вирішено на L3\n");
            return true;
        }

        return super.handle(issue);
    }
}

// L4
class AdminSupport extends SupportHandler {
    handle(issue) {
        log("L4: Адміністратор");

        if (issue === "ban") {
            log("✔ вирішено на L4\n");
            return true;
        }

        return super.handle(issue);
    }
}

export function runChain() {
    const l1 = new BasicSupport();
    const l2 = new TechSupport();
    const l3 = new AdvancedSupport();
    const l4 = new AdminSupport();

    l1.setNext(l2).setNext(l3).setNext(l4);

    const cases = ["ban", "internet", "unknown"];

    cases.forEach(c => {
        log(`\n--- ISSUE: ${c} ---`);
        let resolved = l1.handle(c);

        while (!resolved) {
            resolved = l1.handle(c);
            break;
        }
    });
}