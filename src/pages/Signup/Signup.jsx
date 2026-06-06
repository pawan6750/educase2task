import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileFrame from '../../components/MobileFrame/MobileFrame';
import InputField from '../../components/InputField/InputField';
import RadioGroup from '../../components/RadioGroup/RadioGroup';
import Button from '../../components/Button/Button';
import './Signup.css';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  password: '',
  company: '',
  isAgency: 'Yes',
};

function Signup({ setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({
      name: formData.fullName || 'Marry Doe',
      email: formData.email || 'Marry@Gmail.com',
      ...formData,
    });
    navigate('/profile');
  };

  return (
    <MobileFrame scrollable>
      <div className="signup">
        <h1 className="signup__title">Create your PopX account</h1>
        <form className="signup__form" onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            name="fullName"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <InputField
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="Marry Doe"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <InputField
            label="Email address"
            name="email"
            type="email"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <InputField
            label="Company name"
            name="company"
            placeholder="Marry Doe"
            value={formData.company}
            onChange={handleChange}
          />
          <RadioGroup
            label="Are you an Agency?"
            name="isAgency"
            options={['Yes', 'No']}
            value={formData.isAgency}
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, isAgency: value }))
            }
            required
          />
          <Button type="submit">Create Account</Button>
        </form>
      </div>
    </MobileFrame>
  );
}

export default Signup;
