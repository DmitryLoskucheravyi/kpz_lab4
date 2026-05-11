import { log } from "../utils/logger.js";

class TextDocument {
    constructor(text = "") {
        this.text = text;
    }
}

class Memento {
    constructor(state) {
        this.state = state;
    }

    getState() {
        return this.state;
    }
}

class TextEditor {
    constructor() {
        this.doc = new TextDocument();
        this.history = [];
    }

    write(text) {
        this.save();
        this.doc.text += text;
    }

    save() {
        this.history.push(
            new Memento(this.doc.text)
        );
    }

    undo() {
        if (!this.history.length) return;

        const prev = this.history.pop();
        this.doc.text = prev.getState();
    }

    print() {
        log(`📝 Document: "${this.doc.text}"`);
    }
}

export function runMemento() {
    const editor = new TextEditor();

    editor.write("Hello ");
    editor.write("world!");
    editor.print();

    editor.undo();
    editor.print();

    editor.undo();
    editor.print();
}