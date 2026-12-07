import express from 'express';
const app = express();

export const home = (req, res) => {
    res.render('port/home', {
        layout: 'layouts/main'
    });
};

export const about = (req, res) => {

    const owner = {
        name: "Daniel Effiong",
        role: "Product Designer & Frontend Engineer",
        location: "Port Harcourt, Nigeria",
        photo: "C:\\Users\\Eberechi\\Desktop\\codes\\exp-port\\public\\media\\mee.png",

        availability: "Booking for October",

        bio: `I design and build interfaces for small teams who need their product to feel considered, not assembled. My work sits between design and code — I sketch, prototype, and ship the same thing, so nothing gets lost translating from one to the other.

Outside client work I write about layout systems and maintain a couple of open-source component libraries.`,

        stats: [
            { label: "Years practicing", value: "7" },
            { label: "Projects shipped", value: "48" },
            { label: "Countries worked with", value: "9" }
        ],

        skills: [
            {
                name: "Product & UI Design",
                level: 5,
                price: "150,000",
                unit: "/ project",
                note: "Full flow, from wireframe to hi-fi"
            },
            {
                name: "Frontend Engineering",
                level: 5,
                price: "120,000",
                unit: "/ project",
                note: "React, Tailwind, EJS, accessibility"
            },
            {
                name: "Design Systems",
                level: 4,
                price: "200,000",
                unit: "/ system",
                note: "Tokens, components, documentation"
            },
            {
                name: "Brand Identity",
                level: 3,
                price: "90,000",
                unit: "/ project",
                note: "Logo, type pairing, palette"
            },
            {
                name: "Consulting",
                level: 4,
                price: "25,000",
                unit: "/ hour",
                note: "Design review, audits, hiring help"
            }
        ],

        extras: [
            {
                title: "Response time",
                desc: "Replies within one business day"
            },
            {
                title: "Revisions",
                desc: "Two rounds included on every fixed-price project"
            },
            {
                title: "Tools",
                desc: "Figma, VS Code, Tailwind, Node, EJS"
            }
        ]
    };

    res.render('port/about', {
        owner,
        layout: 'layouts/main'
    });
};

export const services = async (req, res, uploads) => {
    res.render('port/services', {
        uploads: uploads
    });
};

export const admin = (req, res) => {
    res.render('port/admin', {
        layout: 'layouts/main'
    });
};
