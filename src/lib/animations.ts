import { animate } from "motion";

export function revealTitle(parent: HTMLElement) {
    const node = parent.firstElementChild as HTMLElement | null;
    if (!node) return;

    node.style.opacity = "0";
    node.style.transform = "translateY(24px)";

    let isVisible = false;

    const observer = new IntersectionObserver(
        ([entry]) => {
            // Entrance Animation
            if (!isVisible && entry.intersectionRatio >= 0.4) {
                isVisible = true;
                animate(node, { opacity: 1, y: 0 }, { duration: 0.6, ease: "easeOut" });
            }
            // Exit Animation
            else if (isVisible && entry.intersectionRatio === 0) {
                isVisible = false;
                animate(node, { opacity: 0, y: 24 }, { duration: 0.01 });
            }
        },
        { threshold: [0, 0.4] } // Fire at 0% and 40% visibility
    );

    observer.observe(node);

    return () => observer.disconnect();
}

export function unblurOnScroll(node: HTMLElement) {
    if (!node) return;

    node.style.filter = "blur(6px)";

    let isVisible = false;

    const observer = new IntersectionObserver(
        ([entry]) => {
            // Entrance Animation
            if (!isVisible && entry.intersectionRatio >= 0.15) {
                isVisible = true;
                animate(node, { filter: "blur(0px)" }, { duration: 0.7, ease: "easeOut" });
            }
            // Exit Animation
            else if (isVisible && entry.intersectionRatio === 0) {
                isVisible = false;
                animate(node, { filter: "blur(6px)" }, { duration: 0.01 });
            }
        },
        { threshold: [0, 0.15] } // Fire at 0% and 15% visibility
    );

    observer.observe(node);

    return () => observer.disconnect();
}