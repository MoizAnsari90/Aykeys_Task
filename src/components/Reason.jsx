
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

const Reason = () => {
    return (
        <div>
            <Container className=' bg-red-500 rounded-3xl h-120'>
                <Row>
                    <Col sx={12} md={6} className='text-white p-5'>
                        <h1 className='pt-5'>Be the Reason Someone Smiles Today!</h1>
                        <p >Your generosity can change lives every donation brings hope, support, and a brighter future. Give today and make a difference!</p>
                        <Button variant="light" size="lg">
                            Donate Now
                        </Button>
                    </Col>
                    <Col x={12} md={6} className='d-flex justify-center items-center pt-20'>
                        <img
                            src="../assets/images/image_3.png"
                            alt=""
                            className="mt-40"
                            style={{ maxHeight: '500px', width: '40%', objectFit: 'cover' }}
                        />
                        <img
                            src="../assets/images/image_2.png"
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

export default Reason;
