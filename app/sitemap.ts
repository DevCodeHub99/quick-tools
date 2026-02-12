import { MetadataRoute } from 'next';
import { tools } from '@/app/lib/tool-loader';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://quicktools.dev';

export default function sitemap(): MetadataRoute.Sitemap {
    const toolPages = tools.map((tool) => ({
        url: `${BASE_URL}/tool/${tool.metadata.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        ...toolPages,
    ];
}
