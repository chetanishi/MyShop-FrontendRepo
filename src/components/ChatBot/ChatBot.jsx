
import { useState } from "react";
import "./ChatBot.css";

const API_URL = "http://localhost:3200/api/chat";

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Messages displayed in the chatbot.
    const [messages, setMessages] = useState([
        {
            role: "bot",
            text: "Hello! Welcome to MyShop. How can I help you today?",
            products: []
        }
    ]);

    // Conversation history sent to the backend.
    const [history, setHistory] = useState([]);

    // Send message to backend.
    const sendMessage = async () => {
        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        // Display customer message.
        setMessages(prev => [
            ...prev,
            {
                role: "user",
                text: userMessage,
                products: []
            }
        ]);

        setMessage("");
        setLoading(true);

        try {
            // Collect IDs of products already displayed.
            const shownProductIds = history
                .filter(item => item.role === "assistant")
                .flatMap(item => item.productIds || []);

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage,
                    history,
                    shownProductIds
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Something went wrong"
                );
            }

            const botReply = data.reply || "Sorry, I couldn't understand that.";

            const products = Array.isArray(data.products)
                ? data.products
                : [];

            const productIds = Array.isArray(data.productIds)
                ? data.productIds
                : [];

            // Update conversation history.
            setHistory(prev => [
                ...prev,
                {
                    role: "user",
                    content: userMessage
                },
                {
                    role: "assistant",
                    content: botReply,
                    productIds
                }
            ]);

            // Display bot response and product cards.
            setMessages(prev => [
                ...prev,
                {
                    role: "bot",
                    text: botReply,
                    products
                }
            ]);

        } catch (error) {
            console.error("Chatbot Error:", error);

            setMessages(prev => [
                ...prev,
                {
                    role: "bot",
                    text: "Sorry, something went wrong. Please try again.",
                    products: []
                }
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chatbot-container">

            {isOpen && (
                <div className="chatbot-window">

                    {/* Chatbot Header */}
                    <div className="chatbot-header">
                        <div>
                            <h3>MyShop AI Assistant</h3>
                            <span>Online | Ready to help</span>
                        </div>

                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chatbot"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Chat Messages */}
                    <div className="chatbot-messages">

                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={
                                    item.role === "user"
                                        ? "user-message"
                                        : "bot-message"
                                }
                            >
                                <p>{item.text}</p>

                                {/* Product Cards */}
                                {item.products?.length > 0 && (
                                    <div className="chatbot-products">

                                        {item.products.map(product => (
                                            <div
                                                className="chatbot-product-card"
                                                key={product._id}
                                            >
                                                <img
                                                    src={product.image}
                                                    alt={product.title}
                                                />

                                                <h4>{product.title}</h4>

                                                <p className="product-price">
                                                    ₹{Number(product.price).toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        ))}

                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Loading Indicator */}
                        {loading && (
                            <div className="bot-message">
                                Thinking...
                            </div>
                        )}

                    </div>

                    {/* Chat Input */}
                    <div className="chatbot-input">

                        <input
                            type="text"
                            placeholder="Ask about products..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    sendMessage();
                                }
                            }}
                            disabled={loading}
                        />

                        <button
                            onClick={sendMessage}
                            disabled={loading || !message.trim()}
                        >
                            Send
                        </button>

                    </div>

                </div>
            )}

            {/* Floating Chat Button */}
            <button
                className="chatbot-toggle"
                onClick={() => setIsOpen(prev => !prev)}
                aria-label="Toggle chatbot"
            >
                {isOpen ? "✕" : "💬"}
            </button>

        </div>
    );
};

export default ChatBot;
