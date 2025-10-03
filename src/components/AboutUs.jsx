import { About_data } from "../utils/About";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";

const AboutUs = () => {
    return (
        <div className="bg-light p-5">
            <Container >
                <Row>
                    <Col xs={12} md={6} className="mb-4 mb-md-0 text-center">
                        <img src="../assets/images/image_1.png" alt=""
                            className="img-fluid rounded shadow ml-2 mt-4"
                            style={{ maxHeight: "500px", objectFit: "cover" }} />
                    </Col>
                    <Col xs={12} md={6} >
                        <h1 className="fw-semibold mb-4 text-center text-md-start">Where Every Click <br /> Sparks a Connection!</h1>
                        <p className="pl-12 fw-bold">A small act of kindness today can create a lifetime of impact for <br />someone in need. Give from the heart and change a life!</p>

                        {
                            About_data.map((item, index) => {
                                const { title, para } = item
                                return (
                                    <Card key={index} className="mb-3 border-0 shadow-sm" >
                                        <Card.Body>
                                            <h3 className="fw-bold">{title}</h3>
                                            <p className="fw-bold">{para}</p>
                                        </Card.Body>
                                    </Card>
                                )
                            })
                        }

                    </Col>
                </Row>
            </Container>
        </div>

    );
}

export default AboutUs;

