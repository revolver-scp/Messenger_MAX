import { useState, useEffect } from "react";
import { Input, Button, Card, List, Space, Modal } from "antd";
import iconDelete from './assets/icons8-delete-512.svg'
import iconEdit from './assets/pencil-square-svgrepo-com.svg'
import axios from "axios";
export default function Messenger() {
  const API = "https://68cab5f5430c4476c34aa18f.mockapi.io/luxury/products/messages";
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [name, setName] = useState('');
  const [edit, setEdit] = useState('')
  const [idx, setIdx] = useState(null)
  const [time, setTime] = useState(null)
  const [data, setData] = useState(null)
  const [author, setAuthor] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const editMessage = (e) => {
    setIsModalOpen(true)
    setEdit(e?.body)
    setIdx(e?.id)
    setTime(e?.time)
    setData(e?.Data)
    setAuthor(e?.author)
  }
  const editFunc = async () => {
    setIsModalOpen(false);
    try {
      await axios.put(`${API}/${idx}`, { author: author, body: edit, Data: `${new Date().toLocaleDateString()}`, Time:`edited, ${new Date().toLocaleTimeString()}` })
      load()
    } catch (error) {
      console.error(error);
    }
  }
  const handleCancel = () => {
    setIsModalOpen(false);
  }
  useEffect(() => {
    const load = async () => {
      const res = await fetch(API);
      const data = await res.json();
      setMessages(data);
    };
    load();
    const interval = setInterval(load, 1000);
    return () => clearInterval(interval);
  }, []);
  async function deleteMessage(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    load()
  }
  const sendMessage = async () => {
    if (!text.trim()) return;
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        author: name,
        body: text,
        Time: new Date().toLocaleTimeString(),
        Data: new Date().toLocaleDateString()
      })
    });
    setText("");
  };
  return (
    <div className="chat-wrapper">
      <Card className="chat-card" title="Dodaraki Telegram by Saiddamir">
        <Input
          value={name}
          onChange={e => setName(e.target.value)}
          className="input-name"
          placeholder="Ваше имя"
        />
        <div style={{ height: "fit-content" }} className="messages-box">
          <List
            dataSource={messages}
            renderItem={m => (
              <div className="msg-item">
                <div className="msg-author">{m.author}</div>
                <div className="msg-body">{m.body}</div>
                <div className="msg-time">{m.Time}</div>
                <div className="msg-time">{m.Data}</div>
                <Space>
                  <Button onClick={() => deleteMessage(m.id)} danger style={{ width: "40px" }}>
                    <img width={"20px"} height={"20px"} src={iconDelete} alt="" />
                  </Button>
                  <Button onClick={() => editMessage(m)} type="dashed" style={{ width: "40px" }}>
                    <img width={"20px"} height={"20px"} src={iconEdit} alt="" />
                  </Button>
                </Space>
                <Modal
                  title="Edit SMS"
                  closable={{ 'aria-label': 'Custom Close Button' }}
                  open={isModalOpen}
                  onOk={editFunc}
                  onCancel={handleCancel}
                >
                  <Input value={edit} placeholder="name" onInput={(e) => setEdit(e.target.value)} />
                </Modal>
              </div>
            )}
          />
        </div>
        <div className="send-row">
          <Input
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key == "Enter" && sendMessage()}
            placeholder="Ваше сообщение..."
            className="msg-input"
          />
          <Button type="primary" onClick={sendMessage} className="send-btn">
            Отправить
          </Button>
        </div>
      </Card>
    </div>
  );
}