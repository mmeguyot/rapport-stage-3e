import zipfile,re,sys,shutil
src,dst=sys.argv[1],sys.argv[2]
zin=zipfile.ZipFile(src); zout=zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    data=zin.read(it.filename)
    if it.filename=='word/document.xml':
        s=data.decode(); n=[0]
        def rep(m):
            n[0]+=1
            return '<w:instrText xml:space="preserve"> SEQ Figure \\* ARABIC </w:instrText><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>%d</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/>'%n[0]
        s=re.sub(r'<w:instrText xml:space="preserve">SEQ Figure</w:instrText><w:fldChar w:fldCharType="separate"/><w:fldChar w:fldCharType="end"/>',rep,s)
        print('captions',n[0]); data=s.encode()
    if it.filename.endswith('/'): continue
    zout.writestr(it,data)
zout.close()
