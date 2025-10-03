import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

const Footer = () => {
    return (
        <div>
            <Container className=' bg-red-500 rounded-t-4xl h-100'>
                <Row>
                    <Col sx={12} md={6} className='text-white p-5'>
                        <h1 className='pt-5'>Join the Fun - Download MyBindle Now!</h1>
                        <p >Your Social Network, Your Way
                            Download MyBindle Now and Be a Part of a Community
                            That Always Evolving!</p>
                        <div className="d-flex gap-3 flex-wrap mt-3">
                            <button className="btn btn-light rounded-pill px-4 py-2 d-flex align-items-center">
                                <img
                                    src="../assets/images/apple.png"
                                    alt="apple"
                                    width={18}
                                    className="me-2"
                                />
                                App Store
                            </button>
                            <button className="btn btn-light rounded-pill px-4 py-2 d-flex align-items-center">
                                <img
                                    src="../assets/images/store.png"
                                    alt="google"
                                    width={18}
                                    className="me-2"
                                />
                                Google Play
                            </button>
                        </div>

                    </Col>
                    <Col x={12} md={6} className='d-flex justify-center items-center pt-20'>
                        <img
                            src="../assets/images/image_4.png"
                            alt=""
                            className="mt-40"
                            style={{ maxHeight: '500px', width: '40%', objectFit: 'cover' }}
                        />
                        <img
                            src="../assets/images/image_5.png"
                            alt=""
                            className=""
                            style={{ maxHeight: '500px', width: '40%', objectFit: 'cover' }}
                        />
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Footer;
