import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Player from './Player';
import players from './players';

function PlayersList() {
  return (
    <Container style={{ paddingTop: 28, paddingBottom: 28 }}>
      <h1 style={{ marginBottom: 18, fontWeight: 900, letterSpacing: -0.5 }}>
        Players
      </h1>

      <Row>
        {players.map((player) => (
          <Col
            key={`${player.name}-${player.team}`}
            xs={12}
            sm={6}
            lg={4}
            xl={3}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}
          >
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;

