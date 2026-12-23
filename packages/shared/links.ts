export const links = {
  caseStudy: 'https://thrift-savings-case-study.vercel.app',
  website: 'https://thrift-savings-website.vercel.app',
  desktop: 'https://thrift-savings-desktop.vercel.app',
  mobile: 'https://thrift-savings-mobile.vercel.app',
};

export const isLive = (url: string) => /^https?:\/\//.test(url);
