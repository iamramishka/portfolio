import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container flex items-center justify-between">
        <div className="socials flex">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.link}
              target={socialImg.link.startsWith('http') ? "_blank" : undefined}
              rel={socialImg.link.startsWith('http') ? "noopener noreferrer" : undefined}
              className="icon"
            >
              <img src={socialImg.imgPath} alt={socialImg.name + " icon"} />
            </a>
          ))}
        </div>
        <div className="">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Ramishka. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
