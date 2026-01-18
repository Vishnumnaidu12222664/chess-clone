import Header from "../components/Header";
import SideNav from "../components/SideNav";
import GameContainer from "../components/game-page-components/GameContainer";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

const Game = () => {
  const { matchId } = useParams();
  const [stompClient, setStompClient] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [playerColor, setPlayerColor] = useState("white");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/game/${matchId}`, {
      credentials: "include",
    })
      .then(res => {
        if (!res.ok) throw new Error("Game not found");
        return res.json();
      })
      .then(data => {
        console.log("Game loaded:", data);
        setGameData(data);
        setPlayerColor(data.playerColor || "white");
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load game");
      });
  }, [matchId]);

  useEffect(() => {
    const socket = new SockJS("http://localhost:8080/ws");
    const client = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("WS connected");
        client.subscribe(`/topic/game/${matchId}`, msg => {
          setGameData(prev => ({ ...prev, ...JSON.parse(msg.body) }));
        });
      },
    });

    client.activate();
    setStompClient(client);

    return () => client.deactivate();
  }, [matchId]);

  if (error) {
    return <div>{error}</div>;
  }

  if (!gameData) {
    return <div>Loading game...</div>;
  }

  return (
    <div className="app-container">
      <SideNav />
      <div className="main-container">
        <Header />
        <GameContainer
          matchId={matchId}
          stompClient={stompClient}
          playerColor={playerColor}
          initialGameData={gameData}
        />
      </div>
    </div>
  );
};

export default Game;
