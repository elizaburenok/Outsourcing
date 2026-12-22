import React from 'react';
import './promo-page-banner-aib.css';
export interface PromoPageBannerAibItem {
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
}
export interface PromoPageBannerAibProps {
    items: PromoPageBannerAibItem[];
    hasIcons?: boolean;
    hasDescriptions?: boolean;
}
export declare const PromoPageBannerAib: React.FC<PromoPageBannerAibProps>;
