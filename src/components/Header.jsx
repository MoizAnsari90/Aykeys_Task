import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";

const Header = () => {
  return (
    <Navbar bg="red-500" expand="lg" className="py-3">
      <Container className="d-flex justify-content-center">
        <Navbar.Brand className="d-flex align-items-center gap-2 fw-bold fs-1 text-white">
          <img
            src="../assets/images/Gemini_Generated_Image.png"
            alt="logo"
            width="60"
            height="40"
            className="d-inline-block align-top"
          />
          Mybindle
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;



