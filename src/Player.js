import Card from 'react-bootstrap/Card';
import placeholderImg from './assets/player-placeholder.svg';

function Player(props) {
  const { name, team, nationality, jerseyNumber, age, imageUrl } = props;
  const resolvedImageUrl = imageUrl || placeholderImg;

  return (
    <Card
      style={{
        width: 320,
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid rgba(0,0,0,0.08)',
        boxShadow: '0 12px 28px rgba(0,0,0,0.10)',
      }}
    >
      <div style={{ background: 'linear-gradient(135deg, #0ea5e9, #22c55e)' }}>
        <Card.Img
          variant="top"
          src={resolvedImageUrl}
          alt={name}
          onError={(e) => {
            if (e.currentTarget.dataset.fallbackApplied) return;
            e.currentTarget.dataset.fallbackApplied = 'true';
            e.currentTarget.src = placeholderImg;
          }}
          style={{
            height: 220,
            objectFit: 'cover',
            filter: 'saturate(1.05) contrast(1.05)',
          }}
        />
      </div>

      <Card.Body style={{ padding: 16 }}>
        <Card.Title style={{ marginBottom: 10, fontWeight: 800 }}>
          {name}
        </Card.Title>

        <Card.Text style={{ margin: 0, lineHeight: 1.75 }}>
          <span style={{ fontWeight: 700 }}>Team:</span> {team}
          <br />
          <span style={{ fontWeight: 700 }}>Nationality:</span> {nationality}
          <br />
          <span style={{ fontWeight: 700 }}>Jersey #:</span> {jerseyNumber}
          <br />
          <span style={{ fontWeight: 700 }}>Age:</span> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Free Agent',
  nationality: 'Unknown',
  jerseyNumber: 0,
  age: 0,
  imageUrl: '',
};

export default Player;
