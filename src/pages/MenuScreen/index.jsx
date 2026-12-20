import { useNavigate } from "react-router-dom";
import BackgroundVideo from "../../components/BackgroundVideo";
import P3Menu from "../../components/P3Menu";

// asset
import menuVideo from "../../assets/Mainn.optimized.mp4";

export default function MenuScreen({ mediaMuted, sfxMuted }) {
	const navigate = useNavigate();
	return (
		<div id="menu-screen">
			<BackgroundVideo src={menuVideo} muted={mediaMuted} />
			<P3Menu onNavigate={(page) => navigate(`/${page}`)} sfxMuted={sfxMuted} />
		</div>
	);
}