import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { TodoListCard } from './components/TodoListCard';
import { Greeting } from './components/Greeting';

function App() {
    return (
        <div
            style={{
                background: '#dbeafe',
                minHeight: '100vh',
                width: '100%',
                padding: '40px'
            }}
        >
            <Container>
                <Row>
                    <Col md={{ offset: 3, span: 6 }}>
                        <div
                            style={{
                                background: '#bfdbfe',
                                padding: '25px',
                                borderRadius: '15px'
                            }}
                        >
                            <Greeting />
                            <TodoListCard />
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default App;