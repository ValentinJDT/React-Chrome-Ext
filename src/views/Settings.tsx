import { FC, useContext, useEffect } from "react";
import SettingsContext from "../contexts/SettingsContext";
import { useNavigate } from "react-router-dom";

const Settings: FC = () => {

  const { setSize } = useContext(SettingsContext);
  const navigate = useNavigate();
  
  useEffect(() => setSize("10em", "10em"), [location]);

  return (
    <>
      <div>My settings</div>
      <button onClick={() => navigate("/")}>Go to home</button>
    </>
  );
};

export default Settings;
