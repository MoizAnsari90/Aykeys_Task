
import Card from "react-bootstrap/Card";
import { install_data } from "../utils/install";


const Install_Section = () => {
    return (
        <>
            <div className="pt-5 pb-5 bg-light text-center">
                <h1 className="fw-bold display-5">How to Install Our App</h1>
                <p className="fw-semibold mb-5">Getting started is quick and easy! Follow these simple steps to install and start using MyBindle today.</p>
                <h1>01 ------- 02 ------- 03</h1>
                <div className="d-flex flex-wrap justify-content-center gap-8 mt-5">
                    {
                        install_data.map((item, index) => {
                            const { title, para } = item
                            return (
                                <Card key={index} style={{ width: "20rem", height: "8rem" }} className="shadow-lg rounded-3xl">
                                    <Card.Body className="bg-light rounded">
                                        <Card.Title className="pt-3">{title}</Card.Title>
                                        <Card.Text>{para}</Card.Text>
                                    </Card.Body>
                                </Card>
                            )
                        })
                    }


                </div>


            </div>

        </>
    );
}

export default Install_Section;
