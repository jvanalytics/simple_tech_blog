export type Article = {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    author: string;
    publishedAt: string;
    readTime: string;
    spotlight: boolean;
};

const articles: Article[] = [
    {
        slug: "best-smartphone-cameras-2026",
        title: "Best Smartphone Cameras in 2026: What Actually Matters",
        excerpt:
            "A practical look at sensor size, computational photography, and low-light performance for everyday users.",
        content:
            "Smartphone camera marketing has become a race of large numbers, but image quality still depends on three things: sensor capability, software tuning, and lens consistency. In 2026, most flagship devices produce excellent daylight shots, so the real separation happens in low light and motion.\n\nWhen evaluating a gadget camera, check shutter speed behavior and color retention before looking at megapixels. A 50MP sensor with stable processing often beats a 200MP sensor that over-sharpens detail. Video users should prioritize stabilization and heat management over flashy zoom claims.\n\nFor daily use, the best camera phone is the one that opens fast, nails skin tones, and captures moving subjects cleanly. Specs are useful, but reliable output is what makes a camera system worth recommending.",
        category: "Smartphones",
        author: "Tech Gadgets Desk",
        publishedAt: "2026-02-20",
        readTime: "6 min read",
        spotlight: true,
    },
    {
        slug: "laptop-buying-guide-students",
        title: "Laptop Buying Guide for Students: Performance Without Overpaying",
        excerpt:
            "How to balance battery life, RAM, and portability when shopping on a realistic budget.",
        content:
            "Students often overspend on processors they never fully use while ignoring RAM and battery health. For most coursework, a modern mid-range chip, 16GB RAM, and fast SSD storage deliver a noticeably better experience than a top-tier CPU with only 8GB RAM.\n\nFocus on keyboard quality, screen brightness, and real-world battery runtime. A reliable 10-hour laptop is more useful than a high-benchmark model that needs charging by lunch. If your classes involve coding or creative tools, prioritize sustained performance and cooling rather than peak turbo speed.\n\nThe best value laptops in 2026 are balanced machines. Upgrade paths and warranty support can matter more than minor benchmark differences.",
        category: "Laptops",
        author: "Ari Vincent",
        publishedAt: "2026-02-12",
        readTime: "5 min read",
        spotlight: true,
    },
    {
        slug: "smart-home-hub-comparison",
        title: "Smart Home Hubs Compared: Stability, Speed, and Compatibility",
        excerpt:
            "A no-hype comparison of major ecosystems and which one is easiest to maintain long term.",
        content:
            "Smart home setups fail most often because of inconsistent standards and weak network planning. Before buying switches or sensors, choose the hub ecosystem that supports your must-have devices and local automations.\n\nMatter compatibility has improved onboarding, but ecosystem maturity still affects reliability. In testing, the most stable setups used wired backbones for core devices and reserved Wi-Fi for portable gadgets.\n\nIf you are building gradually, start with lighting and routines first. A smaller, stable setup is better than a large collection of devices that requires constant troubleshooting.",
        category: "Smart Home",
        author: "Tech Gadgets Desk",
        publishedAt: "2026-01-30",
        readTime: "4 min read",
        spotlight: false,
    },
    {
        slug: "wearable-tech-fitness-tracking",
        title: "Wearable Tech in 2026: Which Fitness Metrics Are Useful?",
        excerpt:
            "Heart rate, recovery scores, and sleep data are everywhere—here’s what to trust.",
        content:
            "Wearables now deliver huge volumes of health data, but not every metric improves training decisions. Heart rate trends, resting heart rate, and consistency of sleep duration remain the most practical indicators for most users.\n\nRecovery scores can be helpful, but treat them as guidance instead of strict instructions. Sensor accuracy varies with skin contact, movement, and device placement. Use trends over time rather than single-day spikes.\n\nFor gadget buyers, battery life and comfort are the deciding factors. A wearable only helps if you actually keep it on.",
        category: "Wearables",
        author: "Mina Lee",
        publishedAt: "2026-01-18",
        readTime: "5 min read",
        spotlight: false,
    },
];

export function getAllArticles(): Article[] {
    return [...articles].sort(
        (first, second) =>
            new Date(second.publishedAt).getTime() -
            new Date(first.publishedAt).getTime(),
    );
}

export function getSpotlightArticles(): Article[] {
    return getAllArticles().filter((article) => article.spotlight);
}

export function getArticleBySlug(slug: string): Article | undefined {
    return articles.find((article) => article.slug === slug);
}
