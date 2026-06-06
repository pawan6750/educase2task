import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileFrame from '../../components/MobileFrame/MobileFrame';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import './Login.css';

function Login({ setUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setUser({ name: 'Marry Doe', email });
    navigate('/profile');
  };

  return (
    <MobileFrame>
      <div className="login">
        <h1 className="login__title">Signin to your PopX account</h1>
        <p className="login__subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <form className="login__form" onSubmit={handleLogin}>
          <InputField
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            disabled={!isFormValid}
            enabled={isFormValid}
          >
            Login
          </Button>
        </form>
      </div>
    </MobileFrame>
  );
}

export default Login;
