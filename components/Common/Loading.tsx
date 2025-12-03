import { images } from '@/constants';
import Image from 'next/image';
import type { StaticImageData } from 'next/image';

export default function Loading() {
    const personalChestBg = images.personalChestBg as StaticImageData | string;
    const backgroundSrc =
        typeof personalChestBg === 'string' ? personalChestBg : personalChestBg.src;

    return (
        <div
            className="w-full min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `url(${backgroundSrc})`
            }}
        >
            <div className="flex flex-col items-center space-y-4">
                <Image
                    src={images.logo}
                    alt="Logo"
                    width={80}
                    height={80}
                    className="mb-4 animate-pulse"
                />
            </div>
        </div>
    );
}
