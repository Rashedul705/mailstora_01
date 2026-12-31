'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import TipTapEditor from './TipTapEditor';

type FaqItem = { question: string; answer: string };

function toLocalInput(value?: string) {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function PostEditor({ initialData = null }: { initialData?: any }) {
    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false);
    const [title, setTitle] = useState(initialData?.title || '');
    const [slug, setSlug] = useState(initialData?.slug || '');
    const [excerpt, setExcerpt] = useState(initialData?.excerpt || '');
    const [content, setContent] = useState(initialData?.content || '');
    const [status, setStatus] = useState(initialData?.status || 'draft');
    const [publishedAt, setPublishedAt] = useState(toLocalInput(initialData?.publishedAt));
    const [scheduledAt, setScheduledAt] = useState(toLocalInput(initialData?.scheduledAt || initialData?.publishedAt));
    const [authorName, setAuthorName] = useState(initialData?.author?.name || 'Rashedul Islam');
    const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle || '');
    const [metaDescription, setMetaDescription] = useState(initialData?.metaDescription || '');
    const [canonical, setCanonical] = useState(initialData?.canonical || '');
    const [ogImage, setOgImage] = useState(initialData?.ogImage || '');
    const [category, setCategory] = useState(initialData?.category || 'Email Marketing');
    const [tags, setTags] = useState<string[]>(initialData?.tags || []);
    const [tagInput, setTagInput] = useState('');
    const [coverImage, setCoverImage] = useState(initialData?.coverImage || '');
    const [faqItems, setFaqItems] = useState<FaqItem[]>(initialData?.faqItems?.length ? initialData.faqItems : []);
    const [relatedSlugs, setRelatedSlugs] = useState<string[]>(initialData?.relatedSlugs || []);
    const [otherPosts, setOtherPosts] = useState<{ slug: string; title: string }[]>([]);
    const [wordCount, setWordCount] = useState(0);
    const [charCount, setCharCount] = useState(0);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    const categories = ["Email Marketing", "Digital Marketing", "Business Growth", "Tutorial", "Case Study"];
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

    useEffect(() => {
        if (!initialData && title && !slug) {
            const generatedSlug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
            setSlug(generatedSlug);
        }
    }, [title, initialData, slug]);

    useEffect(() => {
        fetch(`${API_BASE}/api/admin/blog`, { credentials: 'include' })
            .then((res) => (res.ok ? res.json() : []))
            .then((posts) => {
                const list = Array.isArray(posts) ? posts : [];
                setOtherPosts(list.filter((p: { slug?: string }) => p.slug && p.slug !== (initialData?.slug || slug)).map((p: { slug: string; title: string }) => ({ slug: p.slug, title: p.title })));
            })
            .catch(() => {});
    }, [API_BASE, initialData?.slug, slug]);

    const uploadFile = async (file: File) => {
        const formData = new FormData();
        formData.append('image', file);
        const res = await fetch(`${API_BASE}/api/admin/blog/upload-image`, {
            method: 'POST',
            body: formData,
            credentials: 'include'
        });
        if (!res.ok) throw new Error('upload failed');
        const data = await res.json();
        return data.url as string;
    };

    const handleSave = async (forceStatus?: string) => {
        setIsSaving(true);
        const saveStatus = forceStatus || status;
        setStatus(saveStatus);

        const postData = {
            title,
            slug,
            excerpt,
            content,
            status: saveStatus,
            publishedAt: publishedAt ? new Date(publishedAt) : (saveStatus === 'published' ? new Date() : undefined),
            scheduledAt: saveStatus === 'scheduled' && scheduledAt ? new Date(scheduledAt) : undefined,
            author: { name: authorName },
            metaTitle,
            metaDescription,
            canonical: canonical || (slug ? `https://mailstora.com/blog/${slug}/` : ''),
            ogImage,
            category,
            tags,
            coverImage,
            faqItems: faqItems.filter((item) => item.question.trim() && item.answer.trim()),
            relatedSlugs,
        };

        try {
            const url = initialData ? `${API_BASE}/api/admin/blog/${initialData._id}` : `${API_BASE}/api/admin/blog`;
            const method = initialData ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(postData),
                credentials: 'include'
            });

            if (res.ok) {
                const savedPost = await res.json();
                setLastSaved(new Date());
                if (!initialData) {
                    router.push(`/admin/blog/${savedPost._id}/edit`);
                }
            } else {
                const err = await res.json();
                alert(`Error saving post: ${err.error}`);
            }
        } catch (error) {
            console.error('Save error:', error);
            alert('Failed to save post.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
        if (!e.target.files || !e.target.files[0]) return;
        try {
            setter(await uploadFile(e.target.files[0]));
        } catch (error) {
            console.error('Upload error:', error);
            alert('Image upload failed. Ensure ImgBB key is set in .env');
        }
    };

    const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const updateFaq = (index: number, field: keyof FaqItem, value: string) => {
        setFaqItems(faqItems.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
    };

    const toggleRelated = (relatedSlug: string) => {
        setRelatedSlugs((current) => current.includes(relatedSlug) ? current.filter((s) => s !== relatedSlug) : [...current, relatedSlug].slice(0, 6));
    };

    let seoScore = 0;
    if (metaTitle.length >= 50 && metaTitle.length <= 60) seoScore += 20;
    if (metaDescription.length >= 140 && metaDescription.length <= 160) seoScore += 20;
    if (coverImage) seoScore += 20;
    if (wordCount >= 300) seoScore += 20;
    if (slug && !/[^a-z0-9-]/.test(slug)) seoScore += 20;

    const fieldStyle = { width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #E2E8F0' } as const;

    return (
        <div style={{ display: 'flex', gap: '2rem', height: '100%', alignItems: 'flex-start' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link href="/admin/blog" className="admin-btn" style={{ background: '#E2E8F0', padding: '0.5rem 1rem' }}>← All Posts</Link>
                        <span style={{ color: '#64748B' }}>Blog / {initialData ? 'Edit Post' : 'New Post'}</span>
                        <span className={`badge ${status === 'published' ? 'badge-completed' : status === 'scheduled' ? 'badge-progress' : 'badge-pending'}`}>{status}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={() => handleSave('draft')} disabled={isSaving} className="admin-btn" style={{ background: '#E2E8F0' }}>
                            {isSaving ? 'Saving...' : 'Save Draft'}
                        </button>
                        <button onClick={() => handleSave('published')} disabled={isSaving} className="admin-btn admin-btn-primary">
                            Publish →
                        </button>
                    </div>
                </div>

                <div className="admin-card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: '80vh' }}>
                    <div style={{ display: 'flex', alignItems: 'center', background: '#F8FAFC', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748B', marginRight: '0.5rem' }}>URL</span>
                        <span style={{ fontFamily: 'monospace' }}>mailstora.com/blog/</span>
                        <input
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                            style={{ border: 'none', background: 'transparent', outline: 'none', fontFamily: 'monospace', color: '#0F172A', flex: 1 }}
                        />
                    </div>

                    <textarea
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Post title..."
                        style={{ fontSize: '2rem', fontWeight: 800, border: 'none', outline: 'none', resize: 'none', width: '100%', color: '#0F172A' }}
                        rows={1}
                        onInput={(e) => {
                            const target = e.target as HTMLTextAreaElement;
                            target.style.height = 'auto';
                            target.style.height = target.scrollHeight + 'px';
                        }}
                    />

                    <textarea
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        placeholder="Write a short excerpt..."
                        style={{ fontSize: '1.125rem', color: '#64748B', border: 'none', outline: 'none', resize: 'none', width: '100%' }}
                        rows={2}
                    />

                    <div style={{ height: '1px', background: '#E2E8F0', margin: '1rem 0' }}></div>

                    <TipTapEditor
                        content={content}
                        onChange={setContent}
                        onWordCountChange={setWordCount}
                        onCharCountChange={setCharCount}
                    />
                </div>

                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B', marginBottom: '1rem' }}>FAQ</h3>
                    <p style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '1rem' }}>These questions appear on the post and in FAQ schema. Leave empty to keep FAQ that is already written in the article.</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {faqItems.map((item, index) => (
                            <div key={index} style={{ border: '1px solid #E2E8F0', borderRadius: '0.5rem', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <input value={item.question} onChange={(e) => updateFaq(index, 'question', e.target.value)} placeholder="Question" style={fieldStyle} />
                                <textarea value={item.answer} onChange={(e) => updateFaq(index, 'answer', e.target.value)} placeholder="Answer" rows={3} style={{ ...fieldStyle, resize: 'vertical' }} />
                                <button type="button" onClick={() => setFaqItems(faqItems.filter((_, i) => i !== index))} className="admin-btn" style={{ alignSelf: 'flex-start', background: '#FEE2E2', color: '#991B1B' }}>Remove</button>
                            </div>
                        ))}
                        <button type="button" onClick={() => setFaqItems([...faqItems, { question: '', answer: '' }])} className="admin-btn" style={{ alignSelf: 'flex-start', background: '#E2E8F0' }}>+ Add FAQ</button>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '0.875rem', padding: '0 1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <span>{wordCount} words</span>
                        <span>~{Math.ceil(wordCount / 200) || 1} min read</span>
                        <span>{charCount} characters</span>
                    </div>
                    {lastSaved && <span>✓ Saved {lastSaved.toLocaleTimeString()}</span>}
                </div>
            </div>

            <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B', marginBottom: '1rem' }}>Post Settings</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Status</label>
                            <select value={status} onChange={(e) => setStatus(e.target.value)} style={fieldStyle}>
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                                <option value="scheduled">Scheduled</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Published date</label>
                            <input type="datetime-local" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} style={fieldStyle} />
                        </div>
                        {status === 'scheduled' && (
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Go live at</label>
                                <input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} style={fieldStyle} />
                            </div>
                        )}
                        {initialData?.updatedAt && (
                            <p style={{ fontSize: '0.8rem', color: '#64748B' }}>Last updated {new Date(initialData.updatedAt).toLocaleString()}</p>
                        )}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Author</label>
                            <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} style={fieldStyle} />
                        </div>
                    </div>
                </div>

                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B' }}>SEO</h3>
                        <span style={{ fontWeight: 800, color: seoScore >= 70 ? '#16A34A' : seoScore >= 40 ? '#CA8A04' : '#DC2626' }}>{seoScore}/100</span>
                    </div>

                    <div style={{ width: '100%', height: '4px', background: '#E2E8F0', borderRadius: '2px', marginBottom: '1.5rem' }}>
                        <div style={{ width: `${seoScore}%`, height: '100%', borderRadius: '2px', background: seoScore >= 70 ? '#16A34A' : seoScore >= 40 ? '#CA8A04' : '#DC2626', transition: 'width 0.3s' }}></div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                <label style={{ fontWeight: 600 }}>Meta Title</label>
                                <span style={{ color: metaTitle.length > 60 ? '#DC2626' : '#64748B' }}>{metaTitle.length}/60</span>
                            </div>
                            <input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} style={fieldStyle} />
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                <label style={{ fontWeight: 600 }}>Meta Description</label>
                                <span style={{ color: metaDescription.length > 160 ? '#DC2626' : '#64748B' }}>{metaDescription.length}/160</span>
                            </div>
                            <textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} rows={3} style={{ ...fieldStyle, resize: 'none' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Canonical URL</label>
                            <input value={canonical} onChange={(e) => setCanonical(e.target.value)} placeholder={slug ? `https://mailstora.com/blog/${slug}/` : 'https://mailstora.com/blog/your-slug/'} style={fieldStyle} />
                        </div>
                    </div>
                </div>

                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B', marginBottom: '1rem' }}>Category & Tags</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)} style={fieldStyle}>
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>Tags</label>
                            <div style={{ border: '1px solid #E2E8F0', borderRadius: '0.5rem', padding: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {tags.map(tag => (
                                    <span key={tag} style={{ background: '#F1F5F9', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        {tag}
                                        <button onClick={() => removeTag(tag)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}>×</button>
                                    </span>
                                ))}
                                <input
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={handleAddTag}
                                    placeholder="Add tag..."
                                    style={{ border: 'none', outline: 'none', flex: 1, minWidth: '100px', fontSize: '0.875rem' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B', marginBottom: '1rem' }}>Related posts</h3>
                    <p style={{ color: '#64748B', fontSize: '0.8rem', marginBottom: '0.75rem' }}>Pick up to 6. If none are selected, related posts are chosen automatically.</p>
                    <div style={{ maxHeight: '220px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {otherPosts.length === 0 ? (
                            <span style={{ color: '#94A3B8', fontSize: '0.8rem' }}>Save other posts first, then choose related ones here.</span>
                        ) : otherPosts.map((p) => (
                            <label key={p.slug} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.8rem' }}>
                                <input type="checkbox" checked={relatedSlugs.includes(p.slug)} onChange={() => toggleRelated(p.slug)} />
                                <span>{p.title}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B', marginBottom: '1rem' }}>Cover Image</h3>
                    {coverImage ? (
                        <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
                            <img src={coverImage} alt="Cover" style={{ width: '100%', borderRadius: '0.5rem', objectFit: 'cover' }} />
                            <button
                                onClick={() => setCoverImage('')}
                                style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                            >
                                Remove
                            </button>
                        </div>
                    ) : (
                        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '120px', border: '2px dashed #CBD5E1', borderRadius: '0.5rem', cursor: 'pointer', color: '#64748B', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                            <span>Click to upload image</span>
                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setCoverImage)} style={{ display: 'none' }} />
                        </label>
                    )}
                    <input value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="Or paste an image URL" style={fieldStyle} />
                </div>

                <div className="admin-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#64748B', marginBottom: '1rem' }}>OG Image</h3>
                    {ogImage ? (
                        <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
                            <img src={ogImage} alt="Open Graph" style={{ width: '100%', borderRadius: '0.5rem', objectFit: 'cover' }} />
                            <button
                                onClick={() => setOgImage('')}
                                style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                            >
                                Remove
                            </button>
                        </div>
                    ) : (
                        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '90px', border: '2px dashed #CBD5E1', borderRadius: '0.5rem', cursor: 'pointer', color: '#64748B', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                            <span>Upload share image</span>
                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setOgImage)} style={{ display: 'none' }} />
                        </label>
                    )}
                    <input value={ogImage} onChange={(e) => setOgImage(e.target.value)} placeholder="Or paste an OG image URL" style={fieldStyle} />
                </div>
            </div>
        </div>
    );
}
