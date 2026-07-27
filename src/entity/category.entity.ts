export class Category {
    private constructor(public readonly id: string, private _name: string) {
        if (_name.trim().length < 3) {
            throw new Error("Nome da categoria deve ter pelo menos 3 caracteres");
        }
    }

    get name(): string {
        return this._name;
    }

    // Cria uma categoria nova (gera o id)
    static create(name: string): Category {
        if (!name || name.trim().length < 3) {
            throw new Error("Nome da categoria deve ter pelo menos 3 caracteres");
        }
        return new Category(crypto.randomUUID(), name.trim());
    }

    // Reconstrói uma categoria já existente (vinda do banco)
    static restore(id: string, name: string): Category {
        if (name.trim().length < 3) {
            throw new Error("Nome da categoria deve ter pelo menos 3 caracteres");
        }
        return new Category(id, name);
    }

    rename(newName: string): void {
        if (!newName || newName.trim().length < 3) {
            throw new Error("Nome da categoria deve ter pelo menos 3 caracteres");
        }
        this._name = newName.trim();
    }
}