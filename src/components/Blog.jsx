import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import { Blog_Data } from "../utils/Blog";
import Button from "react-bootstrap/Button";

const Blog = () => {
  return (
    <div className="py-5 bg-light">
      <Container>
        <Row>
          <Col className="text-center mb-5">
            <h1 className="fw-bold">What Our Users Say</h1>
          </Col>
        </Row>
        <Row className="g-4">
          {Blog_Data.map((item, index) => {
            const { name, para, image, country } = item;
            return (
              <Col key={index} xs={12} sm={6} md={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <Card.Title className="text-warning fs-3">★★★★★</Card.Title>
                    <Card.Text className="text-muted">{para}</Card.Text>
                    <div className="d-flex align-items-center mt-3">
                      <img
                        src={image}
                        alt={name}
                        width={50}
                        height={50}
                        className="rounded-circle me-3"
                      />
                      <div>
                        <h6 className="mb-0 fw-bold">{name}</h6>
                        <small className="text-secondary">{country}</small>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
        <Row className="mt-5">
          <Col className="d-flex justify-content-center">
            <Button variant="dark" size="lg">
              See More
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Blog;
