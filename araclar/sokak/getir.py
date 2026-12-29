import re,shutil,pathlib
D=pathlib.Path('/home/claude/dostkafe/dist');O=pathlib.Path('/home/claude/dost21')
h=(D/'index.html').read_text()
css=re.search(r'href="(/_astro/[^"]+\.css)"',h)[1];js=re.search(r'src="(/_astro/[^"]+\.js)"',h)[1]
c=(D/css[1:]).read_text().replace('/assets/anasayfa/','');j=(D/js[1:]).read_text().replace('/assets/anasayfa/','')
(O/'site.css').write_text(c);(O/'site.js').write_text(j)
h=h.replace(css,'site.css').replace(js,'site.js').replace('/assets/anasayfa/','')
h=re.sub(r'<link rel="(icon|canonical|apple-touch-icon|manifest|sitemap)"[^>]*>','',h);h=re.sub(r'<meta (property="og:|name="twitter:)[^>]*>','',h)
h=re.sub(r'<script type="application/ld\+json">.*?</script>','',h,flags=re.S)
h=re.sub(r'<title>.*?</title>','<title>Dost internet kafe, film açılışı</title>',h)
h=re.sub(r'href="(/(?:yazilim|kafe|teknik|projeler|blog))"',r'href="https://dostkafe.vercel.app\1" target="_blank" rel="noopener"',h)
(O/'index.html').write_text(h)
for f in (D/'assets/anasayfa').iterdir():
    if f.is_file() and (f.name in h or f.name in j or f.name in c or re.match(r'(cikis\d?-|inis\d?-|sokak\d?-|kapi-film|acilis-tel|su-tel|tost-)',f.name)): shutil.copy(f,O/f.name)
    else: print('kullanilmiyor',f.name,f.stat().st_size)
