import {FaGithub, FaTwitter, FaDiscord, FaTwitch} from "react-icons/fa";

// --- Social links ---
const socialLinks = [
    { href: "https://github.com", icon: <FaGithub /> },
    { href: "https://twitter.com", icon: <FaTwitter /> },
    { href: "https://discord.com", icon: <FaDiscord /> },
    { href: "https://twitch.com", icon: <FaTwitch />}
];

// --- Navigation links ---
const navLinks = ['Home', 'Agents', 'Maps', 'About'];

// --- Scroll to top (smooth) ---
const scrollToTop = () => {
    const start = window.scrollY;
    const duration = 1800;
    const startTime = performance.now();

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const animateScroll = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = easeOutQuart(progress);

        window.scrollTo(0, start * (1 - ease));

        if (elapsed < duration) requestAnimationFrame(animateScroll);
    };

    requestAnimationFrame(animateScroll);
};

const Footer = () => {
    return (
        <footer className="relative w-full bg-black text-blue-50 border-t border-hsla overflow-hidden">
            {/* Main content */}
            <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8 relative z-10">

                {/* Branding (clickable logo) */}
                <div
                    onClick={scrollToTop}
                    className="flex flex-col items-center md:items-start cursor-pointer group"
                >
                    <h2 className="font-zentry special-font text-2xl uppercase tracking-wide transition group-hover:text-pink-300">
                        Valora<b>n</b>t
                    </h2>
                    <p className="mt-2 text-sm font-circular-web text-blue-75 text-center md:text-left">
                        The realm shifts. Heroes awaken. Victory awaits.
                    </p>
                </div>

                {/* Navigation */}
                <nav className="flex flex-wrap justify-center gap-6 md:gap-10">
                    {navLinks.map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="nav-hover-btn">
                            {item}
                        </a>
                    ))}
                </nav>

                {/* Social Links */}
                <div className="flex gap-4 justify-center">
                    {socialLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-center size-10 rounded-full border-hsla hover:bg-pink-300 transition"
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
