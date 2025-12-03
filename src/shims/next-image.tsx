import { forwardRef, type CSSProperties, type ImgHTMLAttributes } from 'react';

export type StaticImageData = {
    src: string;
    height: number;
    width: number;
    blurDataURL?: string;
};

type NextImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
    src: string | StaticImageData;
    quality?: number;
    fill?: boolean;
	objectFit?: CSSProperties['objectFit'];
	objectPosition?: CSSProperties['objectPosition'];
	priority?: boolean;
};

const resolveSrc = (src: string | StaticImageData) => (typeof src === 'string' ? src : src.src);

const Image = forwardRef<HTMLImageElement, NextImageProps>(
	({ src, alt, fill, style, objectFit, objectPosition, priority: _priority, ...rest }, ref) => {
        const resolvedSrc = resolveSrc(src);
		let computedStyle: CSSProperties = {
			...(style || {})
		};

		if (fill) {
			computedStyle = {
				position: 'absolute',
				inset: 0,
				width: '100%',
				height: '100%',
				objectFit: objectFit || 'cover',
				...computedStyle
			};
		}

		if (objectFit) {
			computedStyle.objectFit = objectFit;
		}

		if (objectPosition) {
			computedStyle.objectPosition = objectPosition;
		}

		return <img ref={ref} src={resolvedSrc} alt={alt} style={computedStyle} {...rest} />;
    }
);

Image.displayName = 'NextImageShim';

export default Image;

