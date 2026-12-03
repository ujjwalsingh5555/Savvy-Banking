export default function BranchIcon() {
    return (
        <svg
            width="26"
            height="26"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Bank Building */}
            <path d="M10 10L24 2L38 10Z" />
            <rect x="8" y="10" width="32" height="4" />

            {/* Bank Pillars */}
            <path d="M14 14V26" />
            <path d="M21 14V26" />
            <path d="M27 14V26" />
            <path d="M34 14V26" />

            {/* Bank Base */}
            <rect x="8" y="26" width="32" height="4" />

            {/* Branch Connections */}
            <path d="M24 32V36" />
            <path d="M8 39V36H40V39" />
            <path d="M24 36V39" />

            {/* Branch Locations */}
            <path d="M12 41C12 44 8 47 8 47S4 44 4 41A4 4 0 0 1 12 41Z" />
            <path d="M28 41C28 44 24 47 24 47S20 44 20 41A4 4 0 0 1 28 41Z" />
            <path d="M44 41C44 44 40 47 40 47S36 44 36 41A4 4 0 0 1 44 41Z" />
        </svg>
    );
}