'use client';

import { ArrowUp, Paperclip, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface ChatMessage {
  id: string;
  role: 'user' | 'system';
  text: string;
  attachment?: string;
}

const FALLBACK_REPLIES = [
  "Aangi's work pairs UI/UX architecture with frontend engineering. Explore ScholarFlex for multi-role product design or Arunika Studio for brand systems.",
  'This portfolio pairs an ink-tinted paper ramp with the 8-swatch Pantone TCX palette across project previews and the 3D model.',
  'During her UI/UX internship at Tech Elecon Pvt. Ltd., Aangi built Figma component libraries and translated design tokens into React variables.',
  'Aangi is available for Product Design, UI/UX, and Visual Design roles. Reach out at aangishah969@gmail.com.',
];

export default function PromptLab() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'system',
      text: "Ask about Aangi's projects, design system workflow, or availability. You can also attach a file to test the input state.",
    },
  ]);
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const replyIdxRef = useRef(0);
  const chatWindowRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const getReply = (text: string, hasFile: boolean) => {
    const q = text.toLowerCase();
    if (hasFile && !text) {
      return 'Attachment received. Aangi bridges Figma component specs with React tokens to keep handoffs predictable.';
    }
    if (q.includes('scholarflex')) {
      return 'ScholarFlex is a student learning and internship management platform. Aangi consolidated weekly logs and coordinator approvals into a 3-step verification flow.';
    }
    if (q.includes('arunika')) {
      return 'Arunika Studio is a brand identity system built on concentric geometric guides, pairing the AS monogram with print and web applications.';
    }
    if (q.includes('palette') || q.includes('color') || q.includes('pantone') || q.includes('design system')) {
      return 'The palette anchors the chrome in Galaxy Blue (#2B4D7D) and uses the 8 Pantone TCX swatches meaningfully inside project previews.';
    }
    if (q.includes('available') || q.includes('hire') || q.includes('role') || q.includes('contact')) {
      return 'Aangi is available for Product Design, UI/UX, and Visual Design roles at aangishah969@gmail.com.';
    }
    const r = FALLBACK_REPLIES[replyIdxRef.current];
    replyIdxRef.current = (replyIdxRef.current + 1) % FALLBACK_REPLIES.length;
    return r;
  };

  const sendPrompt = (overrideText?: string) => {
    const raw = (overrideText ?? input).trim();
    if (!raw && !attachment) return;

    const currentAttachment = attachment;
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        role: 'user',
        text: raw || 'Attached a file',
        attachment: currentAttachment ?? undefined,
      },
    ]);

    setInput('');
    setAttachment(null);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    if (fileInputRef.current) fileInputRef.current.value = '';

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          role: 'system',
          text: getReply(raw, Boolean(currentAttachment)),
        },
      ]);
    }, 600);
  };

  return (
    <div className="playground-ui-card">
      <div className="playground-card-topbar">
        <div className="window-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="playground-card-title">prompt-kit.tsx</span>
      </div>

      <div className="prompt-suggestion-row">
        <button
          type="button"
          className="prompt-suggestion-chip"
          onClick={() => sendPrompt('Tell me about ScholarFlex')}
        >
          ScholarFlex overview
        </button>
        <button
          type="button"
          className="prompt-suggestion-chip"
          onClick={() => sendPrompt('Explain the Pantone color system')}
        >
          Pantone palette
        </button>
        <button
          type="button"
          className="prompt-suggestion-chip"
          onClick={() => sendPrompt('Is Aangi available for roles?')}
        >
          Availability
        </button>
      </div>

      <div className="playground-chat-window" ref={chatWindowRef}>
        {messages.map((m) => (
          <div key={m.id} className={`chat-msg ${m.role}`}>
            {m.attachment && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  opacity: 0.85,
                  marginBottom: '4px',
                  borderBottom: '1px solid rgba(255,255,255,0.2)',
                  paddingBottom: '4px',
                }}
              >
                <Paperclip size={16} strokeWidth={1.5} />
                {m.attachment}
              </span>
            )}
            {m.text}
          </div>
        ))}
        {isTyping && <div className="chat-msg system typing">Thinking</div>}
      </div>

      <div className="prompt-input">
        {attachment && (
          <div className="prompt-attachment-badge">
            <Paperclip size={16} strokeWidth={1.5} />
            <span>{attachment}</span>
            <button
              type="button"
              className="remove-btn"
              aria-label="Remove attachment"
              onClick={() => {
                setAttachment(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>
        )}

        <textarea
          ref={textareaRef}
          className="prompt-input-textarea"
          placeholder="Ask a question"
          rows={1}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendPrompt();
            }
          }}
        />

        <div className="prompt-input-actions">
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setAttachment(f.name);
            }}
          />

          <div className="prompt-input-actions-group">
            <button
              type="button"
              className="prompt-button-action"
              aria-label="Attach file"
              title="Attach file"
              onClick={() => fileInputRef.current?.click()}
            >
              <Paperclip size={16} strokeWidth={1.5} />
            </button>
          </div>

          <div className="prompt-input-actions-group">
            <span className="keycap">Enter</span>
            <button
              type="button"
              className="prompt-button-action primary"
              aria-label="Send"
              title="Send"
              onClick={() => sendPrompt()}
            >
              <ArrowUp size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
