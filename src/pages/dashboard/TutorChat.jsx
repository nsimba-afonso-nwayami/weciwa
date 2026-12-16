import { useLocation } from "react-router-dom";

import TutorChatPage from "../../components/dashboard/tutor-weciwa/TutorChatPage";

export default function TutorChat() {
  const location = useLocation();

  const {
    language = "Inglês",
    area = "Geral",
    settings = null,
  } = location.state || {};

  return (
    <>
      <title>Tutor WeCiwa | Conversa</title>

      <TutorChatPage
        language={language}
        area={area}
        settings={settings}
      />
    </>
  );
}
