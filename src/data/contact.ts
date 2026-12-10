const withProtocol = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

export const contact = {
    email: 'johnnyvq31@gmail.com',
    linkedin: withProtocol('https://www.linkedin.com/in/johnny-varela'),
    github: withProtocol('https://github.com/Johnnysvq'),
  };