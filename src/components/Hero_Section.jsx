import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Hero_section = () => {
  return (
    <div className="bg-red-500 py-5">
      <Container>
        <Row className="flex align-items-center justify-items-center">
          <Col sx={12} md={6} className="text-white text-center text-md-start mb-4 mb-md-0">
            <h1 className="fw-bold display-5 display-md-4 mb-3">
              Stay Connected <br /> Stay Social <br /> Stay You!
            </h1>
            <p className="fs-5 fs-md-5">
              A place where friendships grow, communities thrive, and moments turn into unforgettable experiences. 
              Whether you're looking to reconnect with old friends, build new relationships, or share what matters most to you – 
              MyBindle is your home on the internet.
            </p>
            <Button variant="light" size="lg">
              Get Started
            </Button>
          </Col>

          <Col sx={12} md={6}>
            <img 
              src="../assets/images/banner.png" 
              alt="" 
              className="ml-30" 
              style={{  maxHeight: '700px', width: '55%', objectFit: 'cover'  }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Hero_section;
