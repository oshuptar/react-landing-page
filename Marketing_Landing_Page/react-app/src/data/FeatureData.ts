import type { FeatureProps } from "../components/Feature/Feature";

export const feature1: FeatureProps = {
    type: "grid-feature",
    isReversed: false,
    headingData: {
        caption: "Premium abstract images",
        heading: "Easy access to top quality images",
        subheading: "In a world where storytelling consta ntly evolves, we lead with groundbreaking images designed for your presentation excellence.",
    },
    cards: [{
        iconSource: "/icons/download-icon.svg",
        heading: "Infinite Download",
        text: "Once you subscribe to our plans, they're all yours. Download as many as you want and use them for work presentations, wallpapers, and much more.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/brush-icon.svg",
        heading: "Purely Handcrafted",
        text: " No AI, no generic images. Crafted from various chemicals, fabrics, clouds, or even particles as small as dust.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/copyright-icon.svg",
        heading: "All Are Under licensed",
        text: "The only limitation with these abstract images is that you are not able to sell them in any form, whether digital or hard copy (such as paintings or prints on paper).",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/money-flow-icon.svg",
        heading: "Cancel Anytime",
        text: "Subscribe at your own pace, and cancel when you feel it's enough.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/team-icon.svg",
        heading: "Empowering For Team",
        text: "We support multiple seats at once, requiring only a single payment.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/repeat-icon.svg",
        heading: "No Limitations",
        text: "Use as many as you want, from Dribbble presentations to PowerPoint presentations.",
        displayDirection: undefined
    },
],
};

export const feature2: FeatureProps = {
    type: "image-feature",
    isReversed: false,
    headingData: {
        caption: "High quality images",
        heading: "For designers, by designers",
        subheading: "Unleash boundless creativity with a large repository of images optimized for designers",
    },
    cards: [
    {
        iconSource: "/icons/hd-icon.svg",
        heading: "5K resolution support",
        text: "All images boast a minimum resolution of 5K, ensuring crisp, crystal-clear quality.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/waterdrop-icon.svg",
        heading: "From water to glass",
        text: "We offer a wide array of abstractions, ranging from water to glass, and encompassing various styles including 3D and vector.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/rainbow-icon.svg",
        heading: "Portrait or landscape",
        text: "Effortlessly adapt your images for any platform - whether it's a stunning wallpaper or captivating Instagram reels and stories.",
        displayDirection: undefined
    },
],
    imageData: {
        source: "/photos/feature-2.jpg",
        text: "decorative photo",
    }
};


export const feature3: FeatureProps = {
    type: "image-feature",
    isReversed: true,
    headingData: {
        caption: "Best-in-class support",
        heading: "Convenience and licensing that empowers",
        subheading: "In a world where storytelling constantly evolves, don't let licensing and poor support hold you down.",
    },
    cards: [
    {
        iconSource: "/icons/rocket-icon.svg",
        heading: "Faster downloads",
        text: "Our robust servers are primed to deliver the highest resolution images swiftly, ensuring a smooth download experience.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/user-icon.svg",
        heading: "Convenience for teams",
        text: "Your single account can accommodate multiple users simultaneously downloading without any disruptions, streamlining teamwork and productivity.",
        displayDirection: undefined
    },
    {
        iconSource: "/icons/copyright-icon.svg",
        heading: "Royalty-free licensing",
        text: "Our straightforward, royalty-free licensing means your chosen images are yours to innovate with, without the hassle of negotiating usage rights for every new project.",
        displayDirection: undefined
    },
],
    imageData: {
        source: "/photos/feature-3.jpg",
        text: "decorative photo",
    }
};

