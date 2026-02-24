import React from "react";

interface FooterProps {
  isMenu?: boolean;
}

const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">LOGO</div>
        <div className="footer-links">
          <div className="footer-section">
            <h4>关于我们</h4>
            <a href="#">公司介绍</a>
            <a href="#">联系我们</a>
          </div>
          <div className="footer-section">
            <h4>帮助中心</h4>
            <a href="#">常见问题</a>
            <a href="#">使用指南</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2024 Demo Project. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
