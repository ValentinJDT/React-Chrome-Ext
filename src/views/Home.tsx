import { FC, useContext, useEffect, useState } from "react";
import SettingsContext from "../contexts/SettingsContext";
import { useNavigate } from "react-router-dom";

const Home: FC = () => {
  const { setSize } = useContext(SettingsContext);
  const navigate = useNavigate();

  const [currentTab, setCurrentTab] = useState<number | undefined>(undefined);

  useEffect(() => setSize("20em", "25em"), [location]);

  /** Get current path with chrome api. */
  const getCurrentTabUrl = () => {
    chrome.tabs.query(
      {
        active: true,
        currentWindow: true,
      },
      ([tab]) => {
        setCurrentTab(tab.id ?? -1);
      }
    );
  };

  function injectedFunction() {
    document.querySelectorAll("div").item(0)?.remove();
  }

  return (
    <>
      <div>Home</div>
      <button onClick={() => navigate("/settings")}>Go to settings</button>
      <button onClick={() => navigate("/")}>Go to previous page</button>
      <button onClick={() => getCurrentTabUrl()}>
        Current tab : {currentTab}
      </button>

      <button
        onClick={() => {
          chrome.tabs.query(
            {
              active: true,
              currentWindow: true,
            },
            ([tab]) => {
              chrome.scripting.executeScript({
                target: { tabId: tab.id ?? 0},
                func: injectedFunction,
              });             
            }
          );
          
        }}
      >
        Clear cookie form
      </button>
    </>
  );
};

export default Home;
