import { useNavigate } from 'react-router-dom';
import MobileFrame from '../../components/MobileFrame/MobileFrame';
import Button from '../../components/Button/Button';
import './Welcome.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="welcome">
        <h1 className="welcome__title">Welcome to PopX</h1>
        <p className="welcome__subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <div className="welcome__actions">
          <Button onClick={() => navigate('/signup')}>Create Account</Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

export default Welcome;
