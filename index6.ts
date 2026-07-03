import express from "express";
import type { Request, Response } from "express";

const router = express.Router();

interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
    {
        id: 1,
        name: "Atharva",
        email: "atharva@gmail.com"
    }
];

// LIST USERS
router.get("/", (req: Request, res: Response) => {
    res.json(users);
});

// GET USER BY ID
router.get("/:id", (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    return res.json(user);
});

// CREATE USER
router.post("/", (req: Request, res: Response) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Name and email are required"
        });
    }

    const user: User = {
        id: users.length + 1,
        name,
        email
    };

    users.push(user);

    return res.status(201).json({
        message: "User created",
        user
    });
});

// EDIT USER
router.patch("/:id", (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    if (req.body.name !== undefined) {
        user.name = req.body.name;
    }

    if (req.body.email !== undefined) {
        user.email = req.body.email;
    }

    return res.json({
        message: "User updated",
        user
    });
});

// DELETE USER
router.delete("/:id", (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);

    const index = users.findIndex(
        u => u.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    const deletedUser = users.splice(
        index,
        1
    )[0];

    return res.json({
        message: "User deleted",
        user: deletedUser
    });
});

export default router;