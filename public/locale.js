export const languages = {
  'zh-CN':'简体中文', en:'English', es:'Español', de:'Deutsch', fr:'Français',
  it:'Italiano', 'pt-BR':'Português (Brasil)', ja:'日本語', ko:'한국어', ar:'العربية',
};
const columns=Object.keys(languages);
const entries = `
工作空间|Workspace|Espacio de trabajo|Arbeitsbereich|Espace de travail|Area di lavoro|Área de trabalho|ワークスペース|작업 공간|مساحة العمل
虚拟总部|Virtual HQ|Sede virtual|Virtuelle Zentrale|Siège virtuel|Sede virtuale|Sede virtual|バーチャル本社|가상 본사|المقر الافتراضي
虚拟办公室|Virtual office|Oficina virtual|Virtuelles Büro|Bureau virtuel|Ufficio virtuale|Escritório virtual|バーチャルオフィス|가상 사무실|المكتب الافتراضي
2.5D 虚拟办公室|2.5D virtual office|Oficina virtual 2.5D|Virtuelles Büro in 2.5D|Bureau virtuel 2,5D|Ufficio virtuale 2,5D|Escritório virtual 2,5D|2.5D バーチャルオフィス|2.5D 가상 사무실|المكتب الافتراضي 2.5D
组织架构|Organization|Organización|Organisation|Organisation|Organizzazione|Organização|組織図|조직도|الهيكل التنظيمي
任务与审批|Tasks and approvals|Tareas y aprobaciones|Aufgaben und Freigaben|Tâches et validations|Attività e approvazioni|Tarefas e aprovações|タスクと承認|작업 및 승인|المهام والموافقات
业务 CRM|CRM|CRM|CRM|CRM|CRM|CRM|取引先 CRM|영업 CRM|إدارة العملاء
绩效榜|Performance|Rendimiento|Leistung|Performance|Prestazioni|Desempenho|実績|성과|الأداء
手机营销|Mobile marketing|Marketing móvil|Mobiles Marketing|Marketing mobile|Marketing mobile|Marketing móvel|モバイル販促|모바일 마케팅|التسويق عبر الهاتف
预算与授权|Budgets and grants|Presupuestos y autorizaciones|Budgets und Befugnisse|Budgets et délégations|Budget e deleghe|Orçamentos e autorizações|予算と権限|예산 및 권한|الميزانية والتفويض
AI 外贸操作系统|AI trade operations|Comercio exterior con IA|KI-Außenhandel|Commerce extérieur IA|Commercio estero IA|Comércio exterior com IA|AI 貿易業務|AI 무역 운영|عمليات التجارة بالذكاء الاصطناعي
本地演示|Local demo|Demo local|Lokale Demo|Démo locale|Demo locale|Demonstração local|ローカルデモ|로컬 데모|عرض محلي
示例业务与模拟回执|Sample operations and mock receipts|Operaciones y recibos de prueba|Beispielabläufe und Testbelege|Activités et reçus simulés|Attività e ricevute simulate|Operações e recibos simulados|サンプル業務と模擬受領|예시 업무 및 모의 영수증|عمليات تجريبية وإيصالات محاكاة
事件流已连接|Live connection|Conexión activa|Live verbunden|Connexion active|Connessione attiva|Conexão ativa|接続済み|연결됨|الاتصال نشط
连接中|Connecting|Conectando|Verbindung läuft|Connexion|Connessione|Conectando|接続中|연결 중|جارٍ الاتصال
重连中|Reconnecting|Reconectando|Erneut verbinden|Reconnexion|Riconnessione|Reconectando|再接続中|재연결 중|جارٍ إعادة الاتصال
暂停全局执行|Pause all operations|Pausar operaciones|Alle Abläufe pausieren|Suspendre les opérations|Sospendi le operazioni|Pausar operações|全体を一時停止|전체 작업 일시 중지|إيقاف كل العمليات مؤقتًا
恢复全局执行|Resume all operations|Reanudar operaciones|Alle Abläufe fortsetzen|Reprendre les opérations|Riprendi le operazioni|Retomar operações|全体を再開|전체 작업 재개|استئناف كل العمليات
新建分公司|New branch|Nueva sucursal|Neue Niederlassung|Nouvelle succursale|Nuova filiale|Nova filial|支社を作成|지사 만들기|فرع جديد
指派任务|Assign task|Asignar tarea|Aufgabe zuweisen|Assigner une tâche|Assegna attività|Atribuir tarefa|タスクを割り当て|작업 할당|إسناد مهمة
合格企业|Qualified companies|Empresas calificadas|Qualifizierte Unternehmen|Entreprises qualifiées|Aziende qualificate|Empresas qualificadas|適格企業|적격 기업|الشركات المؤهلة
有效联系人|Verified contacts|Contactos verificados|Verifizierte Kontakte|Contacts vérifiés|Contatti verificati|Contatos verificados|確認済み連絡先|검증된 연락처|جهات اتصال موثقة
业务询盘|Inquiries|Consultas|Anfragen|Demandes|Richieste|Consultas|問い合わせ|문의|الاستفسارات
当前任务|Current task|Tarea actual|Aktuelle Aufgabe|Tâche actuelle|Attività attuale|Tarefa atual|現在のタスク|현재 작업|المهمة الحالية
已用预算|Spend|Gasto|Ausgaben|Dépenses|Spesa|Gastos|支出|지출|الإنفاق
CRM 合格档案|Qualified CRM records|Registros CRM calificados|Qualifizierte CRM-Einträge|Fiches CRM qualifiées|Record CRM qualificati|Registros CRM qualificados|適格な CRM レコード|적격 CRM 기록|سجلات العملاء المؤهلة
已标记为核验通过|Marked verified|Marcados como verificados|Als verifiziert markiert|Marqués comme vérifiés|Contrassegnati come verificati|Marcados como verificados|確認済み|검증 표시됨|محددة كموثقة
已确认业务需求|Confirmed business needs|Necesidades comerciales confirmadas|Bestätigter Geschäftsbedarf|Besoins commerciaux confirmés|Esigenze commerciali confermate|Necessidades comerciais confirmadas|確認済みの商談ニーズ|확인된 비즈니스 수요|احتياجات تجارية مؤكدة
选择工位查看当前任务和状态|Select a desk to see its task and status|Elige un puesto para ver su tarea y estado|Arbeitsplatz für Aufgabe und Status wählen|Choisissez un poste pour voir sa tâche et son état|Seleziona una postazione per vedere attività e stato|Selecione uma estação para ver a tarefa e o status|席を選んでタスクと状態を確認|좌석을 선택해 작업과 상태 확인|اختر مكتبًا لعرض المهمة والحالة
放大|Zoom in|Ampliar|Vergrößern|Agrandir|Ingrandisci|Ampliar|拡大|확대|تكبير
全景|Fit view|Vista completa|Gesamtansicht|Vue d’ensemble|Panoramica|Vista completa|全体表示|전체 보기|عرض كامل
企业研究|Company research|Investigación de empresas|Unternehmensrecherche|Recherche d’entreprises|Ricerca aziende|Pesquisa de empresas|企業調査|기업 조사|أبحاث الشركات
品牌营销|Marketing|Marketing|Marketing|Marketing|Marketing|Marketing|マーケティング|마케팅|التسويق
销售与跟单|Sales and follow-up|Ventas y seguimiento|Vertrieb und Nachverfolgung|Ventes et suivi|Vendite e follow-up|Vendas e acompanhamento|営業とフォロー|영업 및 후속 관리|المبيعات والمتابعة
经营管理|Management|Dirección|Leitung|Direction|Direzione|Gestão|経営管理|경영 관리|الإدارة
经营支持|Operations support|Apoyo operativo|Operative Unterstützung|Soutien opérationnel|Supporto operativo|Suporte operacional|業務支援|운영 지원|الدعم التشغيلي
组织与筹建|People and expansion|Personal y expansión|Personal und Expansion|Personnel et expansion|Risorse umane ed espansione|Pessoas e expansão|人事と拠点開設|인사 및 확장|الموارد البشرية والتوسع
总裁办公室|Executive office|Despacho ejecutivo|Geschäftsleitung|Bureau de direction|Ufficio direzionale|Gabinete executivo|社長室|대표이사실|المكتب التنفيذي
首席执行官|CEO|Dirección general|Geschäftsführung|Direction générale|Direzione generale|Direção executiva|最高経営責任者|최고경영자|الرئيس التنفيذي
真人 CEO|Human CEO|Dirección humana|Menschliche Geschäftsführung|Direction humaine|Direzione umana|Direção humana|人間の CEO|사람 CEO|رئيس تنفيذي بشري
审核任务、分公司授权与预算。|Reviews tasks, branch grants and budgets.|Revisa tareas, autorizaciones y presupuestos.|Prüft Aufgaben, Befugnisse und Budgets.|Valide les tâches, délégations et budgets.|Valuta attività, deleghe e budget.|Revisa tarefas, autorizações e orçamentos.|タスク、支社権限、予算を審査します。|작업, 지사 권한 및 예산을 검토합니다.|يراجع المهام وتفويض الفروع والميزانيات.
外贸总监|Trade director|Director de comercio|Außenhandelsleitung|Direction commerciale|Direttore commerciale|Diretor comercial|貿易統括|무역 총괄|مدير التجارة
海关专员|Customs analyst|Analista aduanero|Zollanalyst|Analyste douanier|Analista doganale|Analista aduaneiro|通関担当|통관 담당|محلل جمركي
企业背调员|Company researcher|Investigador de empresas|Unternehmensrechercheur|Analyste d’entreprises|Ricercatore aziende|Pesquisador de empresas|企業調査担当|기업 조사 담당|باحث شركات
采购联系人专员|Contact researcher|Analista de contactos|Kontaktrecherche|Analyste de contacts|Ricercatore contatti|Analista de contatos|調達窓口調査|구매 담당자 조사|باحث جهات الشراء
外贸业务员|Trade sales|Ventas internacionales|Internationaler Vertrieb|Ventes internationales|Vendite internazionali|Vendas internacionais|海外営業|해외 영업|المبيعات الدولية
跟单员|Order coordinator|Coordinador de pedidos|Auftragskoordination|Suivi des commandes|Coordinatore ordini|Coordenador de pedidos|受注管理|주문 관리|منسق الطلبات
市场情报员|Market analyst|Analista de mercado|Marktanalyst|Analyste de marché|Analista di mercato|Analista de mercado|市場調査担当|시장 분석 담당|محلل السوق
广告设计师|Ad designer|Diseñador publicitario|Werbedesign|Design publicitaire|Designer pubblicitario|Designer publicitário|広告デザイナー|광고 디자이너|مصمم إعلانات
社媒运营员|Social media manager|Gestor de redes|Social-Media-Management|Gestionnaire des réseaux|Gestore social|Gestor de redes|SNS 担当|소셜 미디어 담당|مسؤول التواصل الاجتماعي
独立站优化师|Website SEO and GEO Specialist|Especialista en SEO y GEO web|SEO- und GEO-Fachkraft|Spécialiste SEO et GEO web|Specialista SEO e GEO web|Especialista em SEO e GEO|Web SEO・GEO 担当|웹 SEO·GEO 담당|أخصائي تحسين البحث والظهور في الذكاء الاصطناعي
分公司筹建负责人|Branch setup lead|Responsable de expansión|Niederlassungsaufbau|Responsable de l’ouverture|Responsabile filiale|Responsável por implantação|支社開設責任者|지사 설립 책임자|مسؤول تأسيس الفروع
手机营销发布员|Mobile publisher|Publicación móvil|Mobiles Publishing|Publication mobile|Pubblicazione mobile|Publicação móvel|モバイル投稿担当|모바일 게시 담당|مسؤول النشر عبر الهاتف
技术工程师|Engineer|Ingeniero|Technik|Ingénieur|Ingegnere|Engenheiro|技術エンジニア|기술 엔지니어|مهندس تقني
财务数据员|Finance analyst|Analista financiero|Finanzanalyst|Analyste financier|Analista finanziario|Analista financeiro|財務分析担当|재무 분석 담당|محلل مالي
德语内容策划员|German content planner|Planificador de contenido alemán|Contentplanung Deutsch|Planification de contenu allemand|Pianificazione contenuti in tedesco|Planejador de conteúdo em alemão|ドイツ語コンテンツ企画|독일어 콘텐츠 기획|مخطط محتوى ألماني
工作中|Working|Trabajando|In Arbeit|En cours|Al lavoro|Trabalhando|作業中|작업 중|يعمل
查询中|Researching|Investigando|Recherchiert|Recherche|In ricerca|Pesquisando|調査中|조회 중|يبحث
沟通中|Communicating|En comunicación|Kommuniziert|En communication|In contatto|Em comunicação|対応中|소통 중|يتواصل
待审批|Needs approval|Por aprobar|Freigabe offen|À valider|Da approvare|Aguardando aprovação|承認待ち|승인 대기|بانتظار الموافقة
待命|Idle|Disponible|Bereit|Disponible|Disponibile|Disponível|待機|대기|متاح
异常|Issue|Incidencia|Störung|Incident|Problema|Incidente|異常|오류|خلل
离线|Offline|Sin conexión|Offline|Hors ligne|Non in linea|Offline|オフライン|오프라인|غير متصل
暂停|Pause|Pausar|Pausieren|Suspendre|Sospendi|Pausar|一時停止|일시 중지|إيقاف مؤقت
工位详情|Desk details|Detalle del puesto|Arbeitsplatzdetails|Détails du poste|Dettagli postazione|Detalhes da estação|席の詳細|좌석 세부 정보|تفاصيل المكتب
请选择一个员工工位。|Select an employee desk.|Selecciona un puesto.|Wählen Sie einen Arbeitsplatz.|Sélectionnez un poste.|Seleziona una postazione.|Selecione uma estação.|社員の席を選択してください。|직원 좌석을 선택하세요.|اختر مكتب موظف.
暂无任务|No task yet|Sin tareas|Keine Aufgabe|Aucune tâche|Nessuna attività|Sem tarefa|タスクなし|작업 없음|لا توجد مهمة
任务详情|Task details|Detalle de la tarea|Aufgabendetails|Détails de la tâche|Dettagli attività|Detalhes da tarefa|タスク詳細|작업 세부 정보|تفاصيل المهمة
操作日志|Activity log|Registro de actividad|Aktivitätsprotokoll|Journal d’activité|Registro attività|Registro de atividades|操作ログ|활동 로그|سجل النشاط
我的办公室|Offices|Oficinas|Büros|Bureaux|Uffici|Escritórios|オフィス一覧|사무실 목록|المكاتب
总部与分公司|HQ and branches|Sede y sucursales|Zentrale und Niederlassungen|Siège et succursales|Sede e filiali|Sede e filiais|本社と支社|본사 및 지사|المقر والفروع
最近动态|Recent activity|Actividad reciente|Letzte Aktivitäten|Activité récente|Attività recenti|Atividade recente|最近の活動|최근 활동|النشاط الأخير
北京时间|Beijing time|Hora de Pekín|Pekinger Zeit|Heure de Pékin|Ora di Pechino|Horário de Pequim|北京時間|베이징 시간|توقيت بكين
员工工位|Employee desks|Puestos de trabajo|Arbeitsplätze|Postes de travail|Postazioni|Estações de trabalho|社員席|직원 좌석|مكاتب الموظفين
个岗位|roles|puestos|Rollen|postes|ruoli|cargos|職種|직무|أدوار
新增岗位|Add role|Añadir puesto|Rolle hinzufügen|Ajouter un poste|Aggiungi ruolo|Adicionar cargo|役割を追加|직무 추가|إضافة دور
保存|Save|Guardar|Speichern|Enregistrer|Salva|Salvar|保存|저장|حفظ
关闭|Close|Cerrar|Schließen|Fermer|Chiudi|Fechar|閉じる|닫기|إغلاق
已保存|Saved|Guardado|Gespeichert|Enregistré|Salvato|Salvo|保存済み|저장됨|تم الحفظ
岗位名称|Role name|Nombre del puesto|Rollenname|Intitulé du poste|Nome del ruolo|Nome do cargo|役割名|직무 이름|اسم الدور
员工显示名称|Employee display name|Nombre visible|Anzeigename|Nom affiché|Nome visualizzato|Nome de exibição|社員表示名|직원 표시 이름|اسم عرض الموظف
所属部门|Department|Departamento|Abteilung|Service|Reparto|Departamento|部門|부서|القسم
岗位职责|Responsibilities|Responsabilidades|Aufgabenbereich|Responsabilités|Responsabilità|Responsabilidades|職務内容|업무 책임|المسؤوليات
KPI 名称|KPI name|Nombre del KPI|KPI-Name|Nom du KPI|Nome KPI|Nome do KPI|KPI 名|KPI 이름|اسم المؤشر
月目标次数|Monthly target|Meta mensual|Monatsziel|Objectif mensuel|Obiettivo mensile|Meta mensal|月間目標|월간 목표|الهدف الشهري
分配预算（¥）|Allocated budget (¥)|Presupuesto asignado (¥)|Zugewiesenes Budget (¥)|Budget alloué (¥)|Budget assegnato (¥)|Orçamento atribuído (¥)|割当予算 (¥)|할당 예산 (¥)|الميزانية المخصصة (¥)
分配员工|Employee|Empleado|Mitarbeiter|Employé|Dipendente|Funcionário|担当者|담당 직원|الموظف
任务名称|Task name|Nombre de tarea|Aufgabenname|Nom de la tâche|Nome attività|Nome da tarefa|タスク名|작업 이름|اسم المهمة
执行类型|Operation type|Tipo de operación|Aufgabentyp|Type d’opération|Tipo di operazione|Tipo de operação|実行種別|작업 유형|نوع العملية
工作|Work|Trabajo|Arbeit|Travail|Lavoro|Trabalho|作業|업무|عمل
查询|Research|Investigación|Recherche|Recherche|Ricerca|Pesquisa|調査|조회|بحث
提交 CEO 审核|Request CEO approval|Solicitar aprobación de dirección|CEO-Freigabe anfordern|Demander la validation de la direction|Richiedi approvazione CEO|Solicitar aprovação do CEO|CEO に承認依頼|CEO 승인 요청|طلب موافقة الرئيس التنفيذي
通过|Approve|Aprobar|Freigeben|Valider|Approva|Aprovar|承認|승인|موافقة
驳回|Reject|Rechazar|Ablehnen|Refuser|Rifiuta|Rejeitar|却下|반려|رفض
开始|Start|Iniciar|Starten|Démarrer|Avvia|Iniciar|開始|시작|بدء
恢复|Resume|Reanudar|Fortsetzen|Reprendre|Riprendi|Retomar|再開|재개|استئناف
取消|Cancel|Cancelar|Abbrechen|Annuler|Annulla|Cancelar|キャンセル|취소|إلغاء
待处理|Pending|Pendiente|Offen|En attente|In attesa|Pendente|未処理|대기 중|قيد الانتظار
进行中|In progress|En curso|In Bearbeitung|En cours|In corso|Em andamento|進行中|진행 중|قيد التنفيذ
已归档|Archived|Archivado|Archiviert|Archivé|Archiviato|Arquivado|アーカイブ済み|보관됨|مؤرشف
已完成|Completed|Completada|Erledigt|Terminée|Completata|Concluída|完了|완료|مكتملة
登记结果|Record result|Registrar resultado|Ergebnis erfassen|Consigner le résultat|Registra esito|Registrar resultado|結果を記録|결과 기록|تسجيل النتيجة
重试|Retry|Reintentar|Erneut versuchen|Réessayer|Riprova|Tentar de novo|再試行|다시 시도|إعادة المحاولة
企业|Companies|Empresas|Unternehmen|Entreprises|Aziende|Empresas|企業|기업|الشركات
商务联系人|Business contacts|Contactos comerciales|Geschäftskontakte|Contacts professionnels|Contatti aziendali|Contatos comerciais|取引先担当者|비즈니스 연락처|جهات الاتصال التجارية
询盘|Inquiries|Consultas|Anfragen|Demandes|Richieste|Consultas|問い合わせ|문의|الاستفسارات
登记记录|Add record|Añadir registro|Eintrag hinzufügen|Ajouter une fiche|Aggiungi record|Adicionar registro|記録を追加|기록 추가|إضافة سجل
签发授权|Issue grant|Emitir autorización|Befugnis erteilen|Accorder une délégation|Concedi delega|Emitir autorização|権限を付与|권한 부여|إصدار تفويض
筹建授权|Branch grants|Autorizaciones de sucursal|Niederlassungsbefugnisse|Délégations de succursale|Deleghe filiali|Autorizações de filiais|支社開設権限|지사 설립 권한|تفويضات الفروع
发布排期|Publishing schedule|Calendario de publicación|Veröffentlichungsplan|Planning de publication|Calendario pubblicazioni|Calendário de publicação|公開予定|게시 일정|جدول النشر
新建发布单|New publication|Nueva publicación|Neue Veröffentlichung|Nouvelle publication|Nuova pubblicazione|Nova publicação|投稿を作成|게시물 만들기|منشور جديد
岗位绩效|Role performance|Rendimiento por puesto|Rollenleistung|Performance des postes|Prestazioni per ruolo|Desempenho por cargo|役割別実績|직무별 성과|أداء الأدوار
组织切换|Switch organization|Cambiar organización|Organisation wechseln|Changer d’organisation|Cambia organizzazione|Trocar organização|組織を切り替え|조직 전환|تبديل المؤسسة
手动登记与证据核验|Manual entry and verification|Registro y verificación|Erfassung und Prüfung|Saisie et vérification|Inserimento e verifica|Registro e verificação|手動登録と確認|수동 등록 및 검증|إدخال وتحقق يدوي
记录类型|Record type|Tipo de registro|Eintragstyp|Type de fiche|Tipo di record|Tipo de registro|記録種別|기록 유형|نوع السجل
名称|Name|Nombre|Name|Nom|Nome|Nome|名称|이름|الاسم
企业官网|Company website|Sitio web|Unternehmenswebsite|Site de l’entreprise|Sito aziendale|Site da empresa|公式サイト|기업 웹사이트|موقع الشركة
来源或核验依据|Source or evidence|Fuente o evidencia|Quelle oder Beleg|Source ou justificatif|Fonte o prova|Fonte ou evidência|出典または根拠|출처 또는 증빙|المصدر أو الدليل
{n} 项待 CEO 审批|{n} awaiting CEO approval|{n} por aprobar|{n} zur CEO-Freigabe|{n} à valider|{n} in approvazione|{n} aguardando aprovação|CEO 承認待ち {n} 件|CEO 승인 대기 {n}건|{n} بانتظار موافقة الرئيس
额度 {n}|Limit {n}|Límite {n}|Limit {n}|Plafond {n}|Limite {n}|Limite {n}|上限 {n}|한도 {n}|الحد {n}
{n} 人|{n} people|{n} personas|{n} Personen|{n} personnes|{n} persone|{n} pessoas|{n} 人|{n}명|{n} أشخاص
运营|Active|Activa|Aktiv|Active|Attiva|Ativa|稼働中|운영 중|نشط
筹建|Setting up|En preparación|Im Aufbau|En préparation|In allestimento|Em implantação|開設準備中|설립 준비|قيد التأسيس
暂无操作记录|No activity yet|Sin actividad|Noch keine Aktivitäten|Aucune activité|Nessuna attività|Sem atividade|操作履歴なし|활동 없음|لا يوجد نشاط
美国市场|US market|Mercado de EE. UU.|US-Markt|Marché américain|Mercato USA|Mercado dos EUA|米国市場|미국 시장|سوق الولايات المتحدة
欧洲市场|European market|Mercado europeo|Europäischer Markt|Marché européen|Mercato europeo|Mercado europeu|欧州市場|유럽 시장|السوق الأوروبية
待确认|Unconfirmed|Sin confirmar|Unbestätigt|À confirmer|Da confermare|A confirmar|確認待ち|확인 대기|بانتظار التأكيد
主导航|Main navigation|Navegación principal|Hauptnavigation|Navigation principale|Navigazione principale|Navegação principal|メインナビゲーション|기본 탐색|التنقل الرئيسي
语言|Language|Idioma|Sprache|Langue|Lingua|Idioma|言語|언어|اللغة
正在连接本地总部…|Connecting to local HQ…|Conectando con la sede local…|Verbindung zur lokalen Zentrale…|Connexion au siège local…|Connessione alla sede locale…|Conectando à sede local…|ローカル本社に接続中…|로컬 본사 연결 중…|جارٍ الاتصال بالمقر المحلي…
排队中|Queued|En cola|In Warteschlange|En file d’attente|In coda|Na fila|キュー待ち|대기열|في قائمة الانتظار
已暂停|Paused|Pausado|Pausiert|Suspendu|Sospeso|Pausado|一時停止中|일시 중지됨|متوقف مؤقتًا
已取消|Cancelled|Cancelado|Abgebrochen|Annulé|Annullato|Cancelado|キャンセル済み|취소됨|ملغى
配置岗位后，员工会出现在办公室。|Add a role to place an employee in the office.|Añade un puesto para incorporar a un empleado.|Nach dem Anlegen einer Rolle erscheint der Mitarbeiter im Büro.|Ajoutez un poste pour afficher un employé dans le bureau.|Aggiungi un ruolo per inserire un dipendente nell’ufficio.|Adicione um cargo para exibir um funcionário no escritório.|役割を追加すると社員がオフィスに表示されます。|직무를 추가하면 직원이 사무실에 표시됩니다.|أضف دورًا ليظهر الموظف في المكتب.
暂无岗位|No roles yet|Sin puestos|Keine Rollen|Aucun poste|Nessun ruolo|Sem cargos|役割なし|직무 없음|لا توجد أدوار
启用|Activate|Activar|Aktivieren|Activer|Attiva|Ativar|有効化|활성화|تفعيل
{n} 个任务|Tasks: {n}|Tareas: {n}|Aufgaben: {n}|Tâches : {n}|Attività: {n}|Tarefas: {n}|タスク {n} 件|작업 {n}건|المهام: {n}
负责人|Lead|Responsable|Leitung|Responsable|Responsabile|Responsável|責任者|담당자|المسؤول
已核验|Verified|Verificado|Verifiziert|Vérifié|Verificato|Verificado|確認済み|검증됨|تم التحقق
待核验|Unverified|Sin verificar|Nicht verifiziert|À vérifier|Da verificare|A verificar|未確認|미검증|بانتظار التحقق
暂无企业记录|No company records|Sin registros de empresas|Keine Unternehmenseinträge|Aucune fiche d’entreprise|Nessuna azienda registrata|Sem registros de empresas|企業記録なし|기업 기록 없음|لا توجد سجلات شركات
暂无商务联系人记录|No business contacts|Sin contactos comerciales|Keine Geschäftskontakte|Aucun contact professionnel|Nessun contatto aziendale|Sem contatos comerciais|取引先担当者なし|비즈니스 연락처 없음|لا توجد جهات اتصال تجارية
暂无询盘记录|No inquiries|Sin consultas|Keine Anfragen|Aucune demande|Nessuna richiesta|Sem consultas|問い合わせなし|문의 없음|لا توجد استفسارات
演示统计|Demo statistics|Estadísticas de prueba|Demo-Statistik|Statistiques de démonstration|Statistiche demo|Estatísticas de demonstração|デモ集計|데모 통계|إحصاءات تجريبية
任务成果记录|Task results|Resultados de tareas|Aufgabenergebnisse|Résultats des tâches|Risultati attività|Resultados das tarefas|タスクの成果|작업 결과|نتائج المهام
自定义岗位按单项 KPI 计算演示分|Custom roles use one KPI for their demo score|Los puestos personalizados usan un KPI para su puntuación de prueba|Benutzerdefinierte Rollen nutzen einen KPI für den Demo-Wert|Les postes personnalisés utilisent un KPI pour leur score de démonstration|I ruoli personalizzati usano un KPI per il punteggio demo|Cargos personalizados usam um KPI para a pontuação demo|カスタム役割のデモ評価は単一 KPI で算出|사용자 지정 직무는 단일 KPI로 데모 점수 산정|تُحسب الدرجة التجريبية للأدوار المخصصة بمؤشر واحد
已登记任务成果|Recorded results|Resultados registrados|Erfasste Ergebnisse|Résultats enregistrés|Risultati registrati|Resultados registrados|記録済み成果|기록된 결과|النتائج المسجلة
暂无评分|No score yet|Sin puntuación|Keine Bewertung|Aucune note|Nessun punteggio|Sem pontuação|評価なし|점수 없음|لا توجد درجة
{n} 分|{n} points|{n} puntos|{n} Punkte|{n} points|{n} punti|{n} pontos|{n} 点|{n}점|{n} نقطة
模拟设备、审批和平台回执|Simulated devices, approvals and platform receipts|Dispositivos, aprobaciones y recibos simulados|Simulierte Geräte, Freigaben und Plattformbelege|Appareils, validations et reçus simulés|Dispositivi, approvazioni e ricevute simulate|Dispositivos, aprovações e recibos simulados|端末・承認・受領のシミュレーション|기기, 승인 및 플랫폼 응답 시뮬레이션|محاكاة الأجهزة والموافقات وإيصالات المنصة
仅在本地推进演示状态|Demo actions run locally|Las acciones de prueba se ejecutan localmente|Demo-Aktionen laufen lokal|Les actions de démonstration restent locales|Le azioni demo avvengono in locale|As ações de demonstração ocorrem localmente|デモ操作はローカルのみ|데모 작업은 로컬에서 실행됩니다|تُنفذ الإجراءات التجريبية محليًا
没有演示发布单。|No demo publications.|Sin publicaciones de prueba.|Keine Demo-Veröffentlichungen.|Aucune publication de démonstration.|Nessuna pubblicazione demo.|Sem publicações de demonstração.|デモ投稿なし。|데모 게시물 없음.|لا توجد منشورات تجريبية.
管理分公司筹建范围和预算额度|Manage branch setup and budget limits|Gestiona la apertura de sucursales y los límites presupuestarios|Niederlassungsaufbau und Budgetgrenzen verwalten|Gérez l’ouverture des succursales et leurs plafonds budgétaires|Gestisci apertura filiali e limiti di budget|Gerencie a implantação das filiais e os limites orçamentários|支社開設と予算上限を管理|지사 설립 범위와 예산 한도 관리|إدارة تأسيس الفروع وحدود الميزانية
总部预算|HQ budget|Presupuesto de la sede|Budget der Zentrale|Budget du siège|Budget della sede|Orçamento da sede|本社予算|본사 예산|ميزانية المقر
分公司已分配|Allocated to branches|Asignado a sucursales|Niederlassungen zugeteilt|Alloué aux succursales|Assegnato alle filiali|Alocado às filiais|支社への配分額|지사 배정액|المخصص للفروع
可分配余额|Available to allocate|Disponible para asignar|Für Zuteilung verfügbar|Solde disponible|Disponibile da assegnare|Disponível para alocar|配分可能残高|배정 가능 잔액|الرصيد المتاح للتخصيص
有效授权可在新建分公司时选择|Choose an active grant when creating a branch|Elige una autorización activa al crear una sucursal|Beim Anlegen einer Niederlassung eine aktive Befugnis wählen|Choisissez une délégation active lors de la création d’une succursale|Scegli una delega attiva per creare una filiale|Escolha uma autorização ativa ao criar uma filial|支社作成時に有効な権限を選択|지사를 만들 때 유효한 권한을 선택하세요|اختر تفويضًا نشطًا عند إنشاء فرع
已撤销|Revoked|Revocado|Widerrufen|Révoqué|Revocato|Revogado|取り消し済み|취소됨|ملغى
已过期|Expired|Vencido|Abgelaufen|Expiré|Scaduto|Expirado|期限切れ|만료됨|منتهي الصلاحية
撤销授权|Revoke grant|Revocar autorización|Befugnis widerrufen|Révoquer la délégation|Revoca delega|Revogar autorização|権限を取り消す|권한 취소|إلغاء التفويض
尚未签发筹建授权。|No branch grants yet.|Sin autorizaciones de sucursal.|Noch keine Niederlassungsbefugnisse.|Aucune délégation de succursale.|Nessuna delega di filiale.|Sem autorizações de filial.|支社開設権限は未発行です。|발급된 지사 권한 없음.|لا توجد تفويضات للفروع.
到期|Expires|Vence|Läuft ab|Expire|Scade|Expira|有効期限|만료|تنتهي الصلاحية
{n} 次|Uses: {n}|Usos: {n}|Nutzungen: {n}|Utilisations : {n}|Utilizzi: {n}|Usos: {n}|利用回数 {n}|사용 횟수 {n}|مرات الاستخدام: {n}
{n} 个岗位/办公室|{n} roles per office|{n} puestos por oficina|{n} Rollen pro Büro|{n} postes par bureau|{n} ruoli per ufficio|{n} cargos por escritório|1 拠点あたり {n} 職種|사무실당 {n}개 직무|{n} أدوار لكل مكتب
请先为该办公室配置岗位|Add a role to this office first.|Añade primero un puesto a esta oficina.|Legen Sie zuerst eine Rolle für dieses Büro an.|Ajoutez d’abord un poste à ce bureau.|Aggiungi prima un ruolo a questo ufficio.|Adicione primeiro um cargo a este escritório.|先にこのオフィスへ役割を追加してください。|이 사무실에 직무를 먼저 추가하세요.|أضف دورًا لهذا المكتب أولًا.
用该分公司的筹建授权演练|Use this branch’s setup grant|Usar la autorización de esta sucursal|Befugnis dieser Niederlassung verwenden|Utiliser la délégation de cette succursale|Usa la delega di questa filiale|Usar a autorização desta filial|この支社の開設権限を使用|이 지사의 설립 권한 사용|استخدم تفويض تأسيس هذا الفرع
登记 CRM 记录|Add CRM record|Añadir registro CRM|CRM-Eintrag hinzufügen|Ajouter une fiche CRM|Aggiungi record CRM|Adicionar registro no CRM|CRM 記録を追加|CRM 기록 추가|إضافة سجل عملاء
已核验通过|Verified|Verificado|Verifiziert|Vérifié|Verificato|Verificado|確認済み|검증됨|تم التحقق
关联企业|Linked company|Empresa vinculada|Verknüpftes Unternehmen|Entreprise associée|Azienda collegata|Empresa vinculada|関連企業|연결된 기업|الشركة المرتبطة
商务岗位|Business role|Cargo comercial|Geschäftsfunktion|Fonction professionnelle|Ruolo aziendale|Cargo comercial|担当職種|비즈니스 직책|الوظيفة التجارية
询盘要点|Inquiry summary|Resumen de la consulta|Zusammenfassung der Anfrage|Résumé de la demande|Riepilogo della richiesta|Resumo da consulta|問い合わせ概要|문의 요약|ملخص الاستفسار
分公司名称|Branch name|Nombre de sucursal|Name der Niederlassung|Nom de la succursale|Nome della filiale|Nome da filial|支社名|지사 이름|اسم الفرع
主营业务|Business focus|Actividad principal|Geschäftsschwerpunkt|Activité principale|Attività principale|Atividade principal|主な事業|주요 사업|النشاط الرئيسي
目标市场|Target market|Mercado objetivo|Zielmarkt|Marché cible|Mercato di riferimento|Mercado-alvo|対象市場|대상 시장|السوق المستهدفة
CEO 自建时的负责人|Lead for CEO-created branch|Responsable de la sucursal creada por dirección|Leitung der vom CEO eingerichteten Niederlassung|Responsable de la succursale créée par la direction|Responsabile della filiale creata dal CEO|Responsável pela filial criada pelo CEO|CEO が開設する場合の責任者|CEO가 설립하는 지사의 담당자|مسؤول الفرع الذي ينشئه الرئيس التنفيذي
预算额度（¥）|Budget limit (¥)|Límite presupuestario (¥)|Budgetgrenze (¥)|Plafond budgétaire (¥)|Limite di budget (¥)|Limite de orçamento (¥)|予算上限 (¥)|예산 한도 (¥)|حد الميزانية (¥)
筹建方式|Setup method|Método de apertura|Aufbaumethode|Mode d’ouverture|Metodo di apertura|Método de implantação|開設方法|설립 방식|طريقة التأسيس
CEO 自建|CEO-led setup|Apertura por dirección|Aufbau durch CEO|Ouverture par la direction|Apertura a cura del CEO|Implantação pelo CEO|CEO が開設|CEO 직접 설립|تأسيس بإشراف الرئيس التنفيذي
签发筹建授权|Issue branch grant|Emitir autorización de sucursal|Niederlassungsbefugnis erteilen|Accorder une délégation de succursale|Concedi delega per filiale|Emitir autorização de filial|支社開設権限を付与|지사 설립 권한 부여|إصدار تفويض لتأسيس فرع
本地演练授权的有效期为 24 小时。|Demo grants are valid for 24 hours.|Las autorizaciones de prueba duran 24 horas.|Demo-Befugnisse gelten 24 Stunden.|Les délégations de démonstration durent 24 heures.|Le deleghe demo sono valide per 24 ore.|As autorizações de demonstração valem 24 horas.|デモ権限は 24 時間有効です。|데모 권한은 24시간 동안 유효합니다.|التفويضات التجريبية صالحة لمدة 24 ساعة.
筹建负责人|Setup lead|Responsable de apertura|Aufbauleitung|Responsable de l’ouverture|Responsabile dell’apertura|Responsável pela implantação|開設責任者|설립 담당자|مسؤول التأسيس
适用市场|Eligible market|Mercado autorizado|Zulässiger Markt|Marché autorisé|Mercato autorizzato|Mercado autorizado|対象市場|허용 시장|السوق المصرح بها
最多可建分公司|Maximum branches|Máximo de sucursales|Maximale Niederlassungszahl|Nombre maximal de succursales|Numero massimo di filiali|Máximo de filiais|支社数の上限|최대 지사 수|الحد الأقصى للفروع
每家公司岗位上限|Maximum roles per branch|Máximo de puestos por sucursal|Maximale Rollen pro Niederlassung|Postes maximum par succursale|Ruoli massimi per filiale|Máximo de cargos por filial|支社ごとの役割上限|지사당 최대 직무 수|الحد الأقصى للأدوار في كل فرع
累计预算上限（¥）|Total budget limit (¥)|Límite de presupuesto total (¥)|Gesamtbudgetgrenze (¥)|Plafond budgétaire total (¥)|Limite di budget totale (¥)|Limite de orçamento total (¥)|総予算上限 (¥)|총 예산 한도 (¥)|إجمالي حد الميزانية (¥)
创建演示发布单|Create demo publication|Crear publicación de prueba|Demo-Veröffentlichung erstellen|Créer une publication de démonstration|Crea una pubblicazione demo|Criar publicação de demonstração|デモ投稿を作成|데모 게시물 만들기|إنشاء منشور تجريبي
使用北京时间。演示发布单只在本地流转。|Uses Beijing time. Demo publications stay local.|Se usa la hora de Pekín. Las publicaciones de prueba son locales.|Es gilt Pekinger Zeit. Demo-Veröffentlichungen bleiben lokal.|Heure de Pékin. Les publications de démonstration restent locales.|Ora di Pechino. Le pubblicazioni demo restano locali.|Horário de Pequim. As publicações de demonstração ficam no ambiente local.|北京時間を使用します。デモ投稿はローカルで処理されます。|베이징 시간 기준입니다. 데모 게시물은 로컬에서 처리됩니다.|يُستخدم توقيت بكين. تبقى المنشورات التجريبية محلية.
素材名称与版本|Asset name and version|Nombre y versión del recurso|Name und Version des Materials|Nom et version du contenu|Nome e versione del materiale|Nome e versão do material|素材名とバージョン|소재 이름 및 버전|اسم المادة وإصدارها
演示企业账号|Demo business account|Cuenta comercial de prueba|Demo-Geschäftskonto|Compte professionnel de démonstration|Account aziendale demo|Conta empresarial de demonstração|デモ用企業アカウント|데모 기업 계정|حساب الأعمال التجريبي
演示工作手机|Demo work phone|Teléfono de trabajo de prueba|Demo-Diensthandy|Téléphone professionnel de démonstration|Telefono di lavoro demo|Celular de trabalho de demonstração|デモ用業務端末|데모 업무용 휴대전화|هاتف العمل التجريبي
唯一发送键|Unique send key|Clave única de envío|Eindeutiger Versandschlüssel|Clé d’envoi unique|Chiave di invio univoca|Chave de envio exclusiva|一意の送信キー|고유 전송 키|مفتاح إرسال فريد
计划时间（北京时间）|Scheduled time (Beijing)|Hora programada (Pekín)|Geplante Zeit (Peking)|Heure prévue (Pékin)|Orario previsto (Pechino)|Horário programado (Pequim)|予定時刻（北京）|예약 시간(베이징)|الوقت المجدول (بكين)
演示心跳（北京时间）|Demo heartbeat (Beijing time)|Última conexión de prueba (Pekín)|Demo-Lebenszeichen (Peking)|Signal de présence de démonstration (Pékin)|Segnale demo (ora di Pechino)|Sinal de atividade de demonstração (Pequim)|デモの最終応答（北京時間）|데모 연결 신호(베이징 시간)|نبض الاتصال التجريبي (توقيت بكين)
岗位预算|Role budget|Presupuesto del puesto|Rollenbudget|Budget du poste|Budget del ruolo|Orçamento do cargo|役割予算|직무 예산|ميزانية الدور
任务和阶段|Tasks and stages|Tareas y etapas|Aufgaben und Phasen|Tâches et étapes|Attività e fasi|Tarefas e etapas|タスクと進行段階|작업 및 단계|المهام والمراحل
待命。暂无指派任务。|Idle. No tasks assigned.|Disponible. Sin tareas asignadas.|Bereit. Keine Aufgaben zugewiesen.|Disponible. Aucune tâche assignée.|Disponibile. Nessuna attività assegnata.|Disponível. Nenhuma tarefa atribuída.|待機中。割り当てなし。|대기 중. 할당된 작업 없음.|متاح. لا توجد مهام مسندة.
查看手机营销|View mobile marketing|Ver marketing móvil|Mobiles Marketing öffnen|Afficher le marketing mobile|Apri il marketing mobile|Ver marketing móvel|モバイル販促を表示|모바일 마케팅 보기|عرض التسويق عبر الهاتف
暂无日志|No logs yet|Sin registros|Keine Protokolle|Aucun journal|Nessun registro|Sem registros|ログなし|로그 없음|لا توجد سجلات
执行员工|Assigned employee|Empleado asignado|Zugewiesener Mitarbeiter|Employé assigné|Dipendente assegnato|Funcionário atribuído|担当社員|담당 직원|الموظف المكلّف
演示任务费用|Demo task cost|Costo de la tarea de prueba|Kosten der Demo-Aufgabe|Coût de la tâche de démonstration|Costo dell’attività demo|Custo da tarefa de demonstração|デモタスクの費用|데모 작업 비용|تكلفة المهمة التجريبية
审批记录|Approval record|Registro de aprobación|Freigabeverlauf|Historique de validation|Registro approvazioni|Registro de aprovação|承認履歴|승인 기록|سجل الموافقة
任务结果|Task result|Resultado de la tarea|Aufgabenergebnis|Résultat de la tâche|Risultato attività|Resultado da tarefa|タスク結果|작업 결과|نتيجة المهمة
总部连接失败|Could not connect to HQ.|No se pudo conectar con la sede.|Verbindung zur Zentrale fehlgeschlagen.|Impossible de se connecter au siège.|Impossibile connettersi alla sede.|Não foi possível conectar à sede.|本社に接続できませんでした。|본사에 연결하지 못했습니다.|تعذر الاتصال بالمقر.
此操作应用于所有本地演示办公室。|This applies to all local demo offices.|Esto se aplica a todas las oficinas de prueba locales.|Dies gilt für alle lokalen Demo-Büros.|Cela s’applique à tous les bureaux de démonstration locaux.|Si applica a tutti gli uffici demo locali.|Isso se aplica a todos os escritórios de demonstração locais.|すべてのローカルデモオフィスに適用されます。|모든 로컬 데모 사무실에 적용됩니다.|ينطبق هذا على جميع المكاتب التجريبية المحلية.
办公室状态已更新|Office status updated|Estado de la oficina actualizado|Bürostatus aktualisiert|État du bureau mis à jour|Stato dell’ufficio aggiornato|Status do escritório atualizado|オフィスの状態を更新しました|사무실 상태가 업데이트됨|تم تحديث حالة المكتب
演示发布状态已更新|Demo publication updated|Publicación de prueba actualizada|Demo-Veröffentlichung aktualisiert|Publication de démonstration mise à jour|Pubblicazione demo aggiornata|Publicação de demonstração atualizada|デモ投稿を更新しました|데모 게시물이 업데이트됨|تم تحديث المنشور التجريبي
撤销筹建授权|Revoke branch grant|Revocar autorización de sucursal|Niederlassungsbefugnis widerrufen|Révoquer la délégation de succursale|Revoca delega di filiale|Revogar autorização de filial|支社開設権限を取り消す|지사 설립 권한 취소|إلغاء تفويض الفرع
撤销后，负责人无法继续使用该授权筹建或增岗。|Revoking this grant prevents the lead from creating branches or adding roles under it.|Revocar esta autorización impide al responsable crear sucursales o añadir puestos con ella.|Nach dem Widerruf kann die Leitung damit keine Niederlassungen anlegen oder Rollen hinzufügen.|La révocation empêche le responsable d’utiliser cette délégation pour créer une succursale ou ajouter des postes.|La revoca impedisce al responsabile di usare la delega per creare filiali o aggiungere ruoli.|A revogação impede que o responsável use a autorização para criar filiais ou adicionar cargos.|取り消すと、この権限で支社の開設や役割追加ができなくなります。|취소하면 담당자가 이 권한으로 지사를 설립하거나 직무를 추가할 수 없습니다.|يمنع الإلغاء المسؤول من إنشاء فروع أو إضافة أدوار بموجب هذا التفويض.
登记演示结果|Record demo result|Registrar resultado de prueba|Demo-Ergebnis erfassen|Consigner le résultat de démonstration|Registra esito demo|Registrar resultado de demonstração|デモ結果を記録|데모 결과 기록|تسجيل النتيجة التجريبية
可核验结果或样本编号|Verifiable result or sample ID|Resultado verificable o ID de muestra|Überprüfbares Ergebnis oder Muster-ID|Résultat vérifiable ou identifiant d’échantillon|Risultato verificabile o ID campione|Resultado verificável ou ID da amostra|検証可能な結果またはサンプル ID|검증 결과 또는 샘플 ID|نتيجة قابلة للتحقق أو معرّف العينة
任务状态已更新|Task status updated|Estado de tarea actualizado|Aufgabenstatus aktualisiert|État de la tâche mis à jour|Stato attività aggiornato|Status da tarefa atualizado|タスクの状態を更新しました|작업 상태가 업데이트됨|تم تحديث حالة المهمة
请检查字段：{n}|Check this field: {n}|Revisa este campo: {n}|Feld prüfen: {n}|Vérifiez ce champ : {n}|Controlla il campo: {n}|Verifique este campo: {n}|入力項目を確認してください：{n}|필드를 확인하세요: {n}|تحقق من هذا الحقل: {n}
运动手套 OEM / ODM|Sports gloves OEM / ODM|Guantes deportivos OEM/ODM|Sporthandschuhe OEM/ODM|Gants de sport OEM/ODM|Guanti sportivi OEM/ODM|Luvas esportivas OEM/ODM|スポーツグローブ OEM／ODM|스포츠 장갑 OEM/ODM|قفازات رياضية OEM/ODM
欧洲骑行装备分公司|European Cycling Equipment Branch|Sucursal europea de equipamiento ciclista|Europäische Niederlassung für Radsportausrüstung|Succursale européenne d’équipement cycliste|Filiale europea per attrezzatura ciclistica|Filial europeia de equipamentos de ciclismo|欧州サイクリング用品支社|유럽 자전거 장비 지사|فرع معدات الدراجات الأوروبي
骑行手套与配件 OEM|Cycling gloves and accessories OEM|Guantes y accesorios de ciclismo OEM|Radsporthandschuhe und Zubehör OEM|Gants et accessoires cyclistes OEM|Guanti e accessori da ciclismo OEM|Luvas e acessórios de ciclismo OEM|サイクリンググローブ・用品 OEM|자전거 장갑 및 액세서리 OEM|قفازات وإكسسوارات الدراجات OEM
小禾|Xiaohe|Xiaohe|Xiaohe|Xiaohe|Xiaohe|Xiaohe|シャオホー|샤오허|شياوخه
小北|Xiaobei|Xiaobei|Xiaobei|Xiaobei|Xiaobei|Xiaobei|シャオベイ|샤오베이|شياوبي
安然|Anran|Anran|Anran|Anran|Anran|Anran|アンラン|안란|آنران
阿关|Aguan|Aguan|Aguan|Aguan|Aguan|Aguan|アーグアン|아관|آغوان
林语|Linyu|Linyu|Linyu|Linyu|Linyu|Linyu|リンユー|린위|لين يو
小柯|Xiaoke|Xiaoke|Xiaoke|Xiaoke|Xiaoke|Xiaoke|シャオコー|샤오커|شياوكه
小满|Xiaoman|Xiaoman|Xiaoman|Xiaoman|Xiaoman|Xiaoman|シャオマン|샤오만|شياومان
小影|Xiaoying|Xiaoying|Xiaoying|Xiaoying|Xiaoying|Xiaoying|シャオイン|샤오잉|شياوينغ
小鹿|Xiaolu|Xiaolu|Xiaolu|Xiaolu|Xiaolu|Xiaolu|シャオルー|샤오루|شياولو
核验美国运动手套进口商|Verify US sports glove importers|Verificar importadores estadounidenses de guantes deportivos|US-Importeure für Sporthandschuhe prüfen|Vérifier les importateurs américains de gants de sport|Verificare gli importatori USA di guanti sportivi|Verificar importadores de luvas esportivas nos EUA|米国のスポーツグローブ輸入業者を確認|미국 스포츠 장갑 수입업체 확인|التحقق من مستوردي القفازات الرياضية في الولايات المتحدة
核对授权贸易记录|Review authorized trade records|Revisar registros comerciales autorizados|Autorisierte Handelsdaten prüfen|Examiner les registres commerciaux autorisés|Esaminare i registri commerciali autorizzati|Revisar registros comerciais autorizados|許可済み貿易記録の照合|승인된 무역 기록 검토|مراجعة سجلات التجارة المصرح بها
美国运动手套品牌背调|Research US sports glove brands|Investigar marcas estadounidenses de guantes deportivos|US-Sporthandschuhmarken recherchieren|Étudier les marques américaines de gants de sport|Ricercare marchi USA di guanti sportivi|Pesquisar marcas de luvas esportivas dos EUA|米国のスポーツグローブブランドを調査|미국 스포츠 장갑 브랜드 조사|البحث عن علامات القفازات الرياضية الأمريكية
整理企业证据|Organize company evidence|Organizar pruebas empresariales|Unternehmensbelege sammeln|Rassembler les preuves sur les entreprises|Organizzare i riscontri aziendali|Organizar evidências sobre empresas|企業の根拠資料を整理|기업 증빙 정리|تنظيم أدلة الشركات
核验采购联系人样本|Verify procurement contact samples|Verificar muestras de contactos de compras|Stichprobe der Einkaufskontakte prüfen|Vérifier un échantillon de contacts achats|Verificare un campione di contatti acquisti|Verificar amostras de contatos de compras|調達窓口のサンプルを確認|구매 담당자 샘플 검증|التحقق من عينة جهات اتصال المشتريات
缺少来源核验|Source verification missing|Falta verificar la fuente|Quellenprüfung fehlt|Vérification de la source manquante|Verifica della fonte mancante|Falta verificar a fonte|出典確認が不足|출처 검증 누락|التحقق من المصدر مفقود
审核运动手套 OEM 开发信|Review OEM sports glove outreach|Revisar correo comercial de guantes deportivos OEM|Akquise-Mail für OEM-Sporthandschuhe prüfen|Relire le message de prospection pour les gants de sport OEM|Rivedere il messaggio commerciale per guanti sportivi OEM|Revisar mensagem comercial para luvas esportivas OEM|スポーツグローブ OEM の営業メールを審査|스포츠 장갑 OEM 영업 메일 검토|مراجعة رسالة تواصل لقفازات رياضية OEM
等候 CEO 审核|Awaiting CEO review|En espera de revisión de dirección|CEO-Prüfung steht aus|En attente de validation de la direction|In attesa di revisione del CEO|Aguardando revisão do CEO|CEO の審査待ち|CEO 검토 대기|بانتظار مراجعة الرئيس التنفيذي
整理样品跟进清单|Prepare the sample follow-up list|Preparar lista de seguimiento de muestras|Liste zur Musternachverfolgung erstellen|Préparer le suivi des échantillons|Preparare l’elenco di follow-up dei campioni|Preparar lista de acompanhamento das amostras|サンプル追跡リストを作成|샘플 후속 관리 목록 작성|إعداد قائمة متابعة العينات
核对跟进记录|Review follow-up records|Revisar registros de seguimiento|Nachverfolgung prüfen|Vérifier les fiches de suivi|Controllare i registri di follow-up|Revisar registros de acompanhamento|フォロー記録を確認|후속 관리 기록 검토|مراجعة سجلات المتابعة
检查工厂素材版本|Check factory asset versions|Comprobar las versiones del material de fábrica|Versionen des Werksmaterials prüfen|Vérifier les versions des contenus d’usine|Controllare le versioni dei materiali della fabbrica|Verificar versões dos materiais da fábrica|工場素材のバージョンを確認|공장 소재 버전 확인|التحقق من إصدارات مواد المصنع
比对素材版本|Compare asset versions|Comparar versiones de recursos|Materialversionen vergleichen|Comparer les versions des contenus|Confrontare le versioni dei materiali|Comparar versões dos materiais|素材バージョンを比較|소재 버전 비교|مقارنة إصدارات المواد
审核品牌内容排期|Review the brand content schedule|Revisar calendario de contenidos de marca|Veröffentlichungsplan der Marke prüfen|Valider le planning de contenu de la marque|Rivedere il calendario dei contenuti del marchio|Revisar calendário de conteúdo da marca|ブランド投稿予定を審査|브랜드 콘텐츠 일정 검토|مراجعة جدول محتوى العلامة
整理美国渠道情报|Compile US channel intelligence|Recopilar información sobre canales de EE. UU.|US-Vertriebskanäle analysieren|Compiler la veille des canaux américains|Raccogliere informazioni sui canali USA|Compilar inteligência sobre canais dos EUA|米国の販売チャネル情報を整理|미국 유통 채널 정보 정리|تجميع معلومات القنوات الأمريكية
归纳渠道样本|Summarize channel samples|Resumir muestras de canales|Kanalstichproben zusammenfassen|Synthétiser les échantillons de canaux|Riassumere i campioni dei canali|Resumir amostras de canais|チャネルのサンプルを要約|채널 샘플 요약|تلخيص عينات القنوات
配置岗位与派单规则，维护培训和绩效证据。|Configure roles and task routing and maintain training and performance records.|Configura puestos, asignaciones y registros de formación y rendimiento.|Rollen und Zuweisungen konfigurieren und Schulungs- und Leistungsdaten pflegen.|Configurer les postes et les affectations et tenir les dossiers de formation et de performance.|Configura ruoli e assegnazioni e aggiorna i dati di formazione e prestazione.|Configure cargos e atribuições e mantenha registros de treinamento e desempenho.|役割と割当ルールを設定し、研修と実績の記録を管理します。|직무와 배정 규칙을 설정하고 교육 및 성과 기록을 관리합니다.|اضبط الأدوار وتوزيع المهام واحتفظ بسجلات التدريب والأداء.
拆解市场目标，跟踪进度、质量和预算。|Break down market goals and track progress, quality and budget.|Desglosa objetivos de mercado y supervisa avance, calidad y presupuesto.|Marktziele aufteilen und Fortschritt, Qualität und Budget überwachen.|Décomposer les objectifs de marché et suivre les progrès, la qualité et le budget.|Suddividi gli obiettivi e monitora avanzamento, qualità e budget.|Desdobre metas de mercado e acompanhe progresso, qualidade e orçamento.|市場目標を分解し、進捗、品質、予算を追跡します。|시장 목표를 세분화하고 진행률, 품질 및 예산을 추적합니다.|قسّم أهداف السوق وتابع التقدم والجودة والميزانية.
整理竞品动态、行业趋势、渠道和展会情报。|Compile competitor, industry, channel and trade show intelligence.|Recopila información sobre competencia, sector, canales y ferias.|Informationen über Wettbewerber, Branchen, Kanäle und Messen sammeln.|Compiler la veille sur les concurrents, le secteur, les canaux et les salons.|Raccogli informazioni su concorrenti, settore, canali e fiere.|Reúna informações sobre concorrentes, setor, canais e feiras.|競合、業界、チャネル、展示会の情報を整理します。|경쟁사, 업계, 채널 및 전시회 정보를 정리합니다.|اجمع معلومات المنافسين والقطاع والقنوات والمعارض.
归集费用和经营数据，复核预算及成本。|Collect operating data and review budgets and costs.|Recopila datos operativos y revisa presupuestos y costos.|Betriebsdaten sammeln und Budgets und Kosten prüfen.|Collecter les données opérationnelles et contrôler budgets et coûts.|Raccogli dati operativi e verifica budget e costi.|Reúna dados operacionais e revise orçamentos e custos.|経営データを集計し、予算と費用を確認します。|운영 데이터를 수집하고 예산과 비용을 검토합니다.|اجمع بيانات التشغيل وراجع الميزانيات والتكاليف.
根据获授权贸易记录核验进口商及采购历史。|Verify importers and purchasing history using authorized trade records.|Verifica importadores e historial de compras con registros autorizados.|Importeure und Einkaufshistorie anhand autorisierter Handelsdaten prüfen.|Vérifier les importateurs et leur historique d’achat à partir de registres autorisés.|Verifica importatori e storico acquisti con registri autorizzati.|Verifique importadores e histórico de compras com registros autorizados.|許可された貿易記録で輸入業者と調達履歴を確認します。|승인된 무역 기록으로 수입업체와 구매 이력을 검증합니다.|تحقق من المستوردين وسجل المشتريات باستخدام سجلات تجارية مصرح بها.
核验企业官网、产品与渠道，记录 OEM 匹配证据。|Verify sites, products and channels and document OEM fit.|Verifica sitios, productos y canales y documenta la adecuación OEM.|Websites, Produkte und Kanäle prüfen und OEM-Eignung dokumentieren.|Vérifier sites, produits et canaux et documenter l’adéquation OEM.|Verifica siti, prodotti e canali e documenta la compatibilità OEM.|Verifique sites, produtos e canais e documente a compatibilidade OEM.|企業サイト、製品、チャネルを確認し、OEM の適合根拠を記録します。|기업 사이트, 제품 및 채널을 확인하고 OEM 적합성 증빙을 기록합니다.|تحقق من المواقع والمنتجات والقنوات ووثق توافق OEM.
核验有关的商务岗位、联系方式及授权来源。|Verify relevant roles, contact details and authorized sources.|Verifica cargos, datos de contacto y fuentes autorizadas.|Relevante Funktionen, Kontaktdaten und autorisierte Quellen prüfen.|Vérifier les fonctions, les coordonnées et les sources autorisées.|Verifica ruoli, recapiti e fonti autorizzate.|Verifique cargos, contatos e fontes autorizadas.|関連職種、連絡先、許可された出典を確認します。|관련 직책, 연락처 및 승인된 출처를 검증합니다.|تحقق من الوظائف وبيانات الاتصال والمصادر المصرح بها.
负责开发、接口验证、故障处理和审核后的部署。|Develop, verify integrations, resolve incidents and deploy approved changes.|Desarrolla, verifica integraciones, resuelve incidencias y despliega cambios aprobados.|Entwickeln, Schnittstellen prüfen, Störungen beheben und freigegebene Änderungen bereitstellen.|Développer, vérifier les intégrations, traiter les incidents et déployer les changements validés.|Sviluppa, verifica le integrazioni, risolvi i problemi e distribuisci le modifiche approvate.|Desenvolva, valide integrações, resolva incidentes e implante mudanças aprovadas.|開発、連携検証、障害対応、承認済みの変更の配備を行います。|개발, 연동 검증, 장애 처리 및 승인된 변경 배포를 담당합니다.|طوّر الأنظمة وتحقق من التكاملات وعالج الأعطال وانشر التغييرات المعتمدة.
准备开发信草稿，整理授权会话和询盘。|Draft outreach and organize authorized conversations and inquiries.|Redacta mensajes comerciales y organiza conversaciones autorizadas y consultas.|Akquise-Entwürfe erstellen und autorisierte Gespräche und Anfragen organisieren.|Préparer la prospection et organiser les échanges autorisés et les demandes.|Prepara bozze di contatto e organizza conversazioni autorizzate e richieste.|Prepare mensagens comerciais e organize conversas autorizadas e consultas.|営業メール案を作成し、許可された会話と問い合わせを整理します。|영업 메일 초안을 작성하고 승인된 대화와 문의를 정리합니다.|أعد مسودات التواصل ونظم المحادثات المصرح بها والاستفسارات.
跟进目录、样品、报价和 CRM 待办。|Follow up on catalogs, samples, quotes and CRM tasks.|Da seguimiento a catálogos, muestras, cotizaciones y tareas de CRM.|Kataloge, Muster, Angebote und CRM-Aufgaben nachverfolgen.|Suivre les catalogues, les échantillons, les devis et les tâches CRM.|Segui cataloghi, campioni, preventivi e attività CRM.|Acompanhe catálogos, amostras, orçamentos e tarefas do CRM.|カタログ、サンプル、見積もり、CRM タスクをフォローします。|카탈로그, 샘플, 견적 및 CRM 작업을 관리합니다.|تابع الكتالوجات والعينات وعروض الأسعار ومهام إدارة العملاء.
制作并核验产品与工厂宣传素材。|Create and verify product and factory marketing assets.|Crea y verifica materiales promocionales de productos y fábrica.|Werbematerial für Produkte und Werk erstellen und prüfen.|Créer et vérifier les contenus promotionnels des produits et de l’usine.|Crea e verifica materiali promozionali per prodotti e fabbrica.|Crie e verifique materiais promocionais de produtos e da fábrica.|製品と工場の宣伝素材を作成し、確認します。|제품 및 공장 홍보 소재를 제작하고 검증합니다.|أنشئ وتحقق من المواد الترويجية للمنتجات والمصنع.
维护内容排期、授权渠道和效果复盘。|Manage content schedules, authorized channels and performance reviews.|Gestiona calendarios, canales autorizados y análisis de resultados.|Inhaltsplanung, autorisierte Kanäle und Erfolgsauswertung pflegen.|Gérer le planning, les canaux autorisés et les bilans de performance.|Gestisci programmazione, canali autorizzati e analisi dei risultati.|Gerencie agendas, canais autorizados e revisões de desempenho.|投稿予定、許可済みチャネル、効果測定を管理します。|콘텐츠 일정, 승인된 채널 및 성과 검토를 관리합니다.|أدر جداول المحتوى والقنوات المصرح بها ومراجعات الأداء.
核对设备、账号和素材版本，记录发布回执。|Check devices, accounts and asset versions and record publishing receipts.|Verifica dispositivos, cuentas y versiones y registra recibos de publicación.|Geräte, Konten und Materialversionen prüfen und Veröffentlichungsbelege erfassen.|Vérifier appareils, comptes et versions et enregistrer les reçus de publication.|Verifica dispositivi, account e versioni e registra le ricevute di pubblicazione.|Verifique dispositivos, contas e versões e registre recibos de publicação.|端末、アカウント、素材の版を確認し、投稿結果を記録します。|기기, 계정, 소재 버전을 확인하고 게시 응답을 기록합니다.|تحقق من الأجهزة والحسابات وإصدارات المواد وسجل إيصالات النشر.
编制筹建方案和预算，在 CEO 授权范围内配置资源。|Prepare setup plans and budgets and allocate resources within CEO authorization.|Prepara planes y presupuestos de expansión y asigna recursos según la autorización.|Aufbaupläne und Budgets erstellen und Ressourcen im Rahmen der CEO-Befugnisse zuweisen.|Préparer les plans et budgets d’ouverture et répartir les ressources autorisées par la direction.|Prepara piani e budget di apertura e assegna risorse secondo la delega del CEO.|Prepare planos e orçamentos e aloque recursos dentro da autorização do CEO.|開設計画と予算を作成し、CEO の承認範囲でリソースを配分します。|설립 계획과 예산을 수립하고 CEO 권한 범위에서 자원을 배정합니다.|أعد خطط التأسيس والميزانيات وخصص الموارد ضمن تفويض الرئيس التنفيذي.
待 CEO 审批|CEO approval pending|Aprobación directiva pendiente|CEO-Freigabe ausstehend|Validation de la direction en attente|Approvazione del CEO in attesa|Aguardando aprovação do CEO|CEO 承認待ち|CEO 승인 대기|بانتظار موافقة الرئيس التنفيذي
已审批|Approved|Aprobado|Freigegeben|Validé|Approvato|Aprovado|承認済み|승인됨|تمت الموافقة
已送达手机|Delivered to phone|Entregado al teléfono|Ans Handy gesendet|Remis au téléphone|Consegnato al telefono|Entregue ao celular|端末に送信済み|휴대전화로 전달됨|تم التسليم للهاتف
设备离线|Device offline|Dispositivo sin conexión|Gerät offline|Appareil hors ligne|Dispositivo offline|Dispositivo offline|端末オフライン|기기 오프라인|الجهاز غير متصل
授权已撤销|Authorization revoked|Autorización revocada|Befugnis widerrufen|Autorisation révoquée|Autorizzazione revocata|Autorização revogada|権限取り消し済み|권한 취소됨|تم إلغاء التفويض
待手机确认|Phone confirmation pending|Confirmación en el teléfono pendiente|Handybestätigung ausstehend|Confirmation sur le téléphone en attente|Conferma dal telefono in attesa|Aguardando confirmação no celular|端末の確認待ち|휴대전화 확인 대기|بانتظار تأكيد الهاتف
账号不匹配|Account mismatch|La cuenta no coincide|Konto stimmt nicht überein|Le compte ne correspond pas|Account non corrispondente|Conta não corresponde|アカウント不一致|계정 불일치|الحساب غير مطابق
平台处理中|Platform processing|Procesando en plataforma|Plattform verarbeitet|Traitement sur la plateforme|Elaborazione sulla piattaforma|Plataforma processando|プラットフォーム処理中|플랫폼 처리 중|المنصة تعالج الطلب
确认超时|Confirmation timed out|Se agotó el tiempo de confirmación|Bestätigung abgelaufen|Délai de confirmation dépassé|Tempo di conferma scaduto|Tempo de confirmação esgotado|確認タイムアウト|확인 시간 초과|انتهت مهلة التأكيد
结果待核验|Result to verify|Resultado pendiente de verificar|Ergebnis zu prüfen|Résultat à vérifier|Esito da verificare|Resultado a verificar|結果確認待ち|결과 검증 대기|النتيجة بانتظار التحقق
模拟回执已登记|Mock receipt recorded|Recibo simulado registrado|Testbeleg erfasst|Reçu simulé enregistré|Ricevuta simulata registrata|Recibo simulado registrado|模擬受領を記録済み|모의 응답 기록됨|تم تسجيل الإيصال المحاكى
平台失败|Platform failed|Error de plataforma|Plattformfehler|Échec de la plateforme|Errore di piattaforma|Falha na plataforma|プラットフォームエラー|플랫폼 오류|فشل المنصة
处理样本|Processing sample|Procesando muestra|Probe wird verarbeitet|Traitement de l’échantillon|Elaborazione del campione|Processando amostra|サンプル処理中|샘플 처리 중|معالجة العينة
由 CEO 暂停|Paused by CEO|Pausado por dirección|Vom CEO pausiert|Suspendu par la direction|Sospeso dal CEO|Pausado pelo CEO|CEO が一時停止|CEO가 일시 중지|أوقفه الرئيس التنفيذي مؤقتًا
等待开始|Awaiting start|En espera de inicio|Start ausstehend|En attente de lancement|In attesa di avvio|Aguardando início|開始待ち|시작 대기|بانتظار البدء
由 CEO 取消|Cancelled by CEO|Cancelado por dirección|Vom CEO abgebrochen|Annulé par la direction|Annullato dal CEO|Cancelado pelo CEO|CEO がキャンセル|CEO가 취소|ألغاه الرئيس التنفيذي
审批通过，等待开始|Approved, awaiting start|Aprobado, pendiente de inicio|Freigegeben, Start ausstehend|Validé, en attente de lancement|Approvato, in attesa di avvio|Aprovado, aguardando início|承認済み、開始待ち|승인됨, 시작 대기|تمت الموافقة، بانتظار البدء
审批驳回|Approval denied|Aprobación denegada|Freigabe abgelehnt|Validation refusée|Approvazione negata|Aprovação negada|承認却下|승인 반려|رُفضت الموافقة
演示结果已登记|Demo result recorded|Resultado de prueba registrado|Demo-Ergebnis erfasst|Résultat de démonstration enregistré|Esito demo registrato|Resultado de demonstração registrado|デモ結果を記録済み|데모 결과 기록됨|تم تسجيل النتيجة التجريبية
等待重新核验|Awaiting re-verification|Pendiente de nueva verificación|Erneute Prüfung ausstehend|Nouvelle vérification en attente|In attesa di nuova verifica|Aguardando nova verificação|再確認待ち|재검증 대기|بانتظار إعادة التحقق
CEO 暂停全局执行|CEO paused all operations|Dirección pausó las operaciones|CEO hat alle Abläufe pausiert|La direction a suspendu les opérations|Il CEO ha sospeso le operazioni|O CEO pausou as operações|CEO が全体を一時停止|CEO가 전체 작업을 일시 중지함|أوقف الرئيس التنفيذي جميع العمليات مؤقتًا
CEO 恢复全局执行|CEO resumed all operations|Dirección reanudó las operaciones|CEO hat alle Abläufe fortgesetzt|La direction a repris les opérations|Il CEO ha ripreso le operazioni|O CEO retomou as operações|CEO が全体を再開|CEO가 전체 작업을 재개함|استأنف الرئيس التنفيذي جميع العمليات
已为 {n} 签发筹建授权|Branch grant issued to {n}|Autorización de sucursal concedida a {n}|Niederlassungsbefugnis an {n} erteilt|Délégation de succursale accordée à {n}|Delega di filiale concessa a {n}|Autorização de filial emitida para {n}|{n} に支社開設権限を付与|{n}에게 지사 설립 권한 부여|صدر تفويض فرع لـ {n}
已撤销 {n} 的筹建授权|Revoked branch grant for {n}|Se revocó la autorización de {n}|Niederlassungsbefugnis für {n} widerrufen|Délégation de {n} révoquée|Delega di filiale per {n} revocata|Autorização de filial de {n} revogada|{n} の支社開設権限を取り消し|{n}의 지사 설립 권한 취소|أُلغي تفويض الفرع لـ {n}
办公室状态更新为 {n}|Office status changed to {n}|Estado de la oficina cambiado a {n}|Bürostatus geändert: {n}|Nouvel état du bureau : {n}|Nuovo stato dell’ufficio: {n}|Novo status do escritório: {n}|オフィスの新しい状態：{n}|사무실 상태가 {n}(으)로 변경됨|تغيرت حالة المكتب إلى {n}
分公司进入筹建|Branch setup started|Comenzó la apertura de la sucursal|Niederlassungsaufbau gestartet|Ouverture de la succursale lancée|Avviata l’apertura della filiale|Implantação da filial iniciada|支社の開設準備を開始|지사 설립 준비 시작|بدأ تأسيس الفرع
已创建工位|Desk created|Puesto creado|Arbeitsplatz erstellt|Poste créé|Postazione creata|Estação criada|席を作成|좌석 생성됨|تم إنشاء المكتب
已指派|Assigned|Asignado|Zugewiesen|Assigné|Assegnato|Atribuído|割り当て済み|할당됨|تم الإسناد
已创建演示发布单|Demo publication created|Publicación de prueba creada|Demo-Veröffentlichung erstellt|Publication de démonstration créée|Pubblicazione demo creata|Publicação de demonstração criada|デモ投稿を作成|데모 게시물 생성됨|تم إنشاء المنشور التجريبي
演示手机发布|Demo mobile publishing|Publicación móvil de prueba|Mobiles Demo-Publishing|Publication mobile de démonstration|Pubblicazione mobile demo|Publicação móvel de demonstração|モバイル投稿デモ|모바일 게시 데모|نشر تجريبي عبر الهاتف
未找到记录|Record not found.|Registro no encontrado.|Eintrag nicht gefunden.|Fiche introuvable.|Record non trovato.|Registro não encontrado.|記録が見つかりません。|기록을 찾을 수 없습니다.|لم يُعثر على السجل.
全局或该办公室已暂停执行|Global operations or this office are paused.|Las operaciones globales o de esta oficina están pausadas.|Alle Abläufe oder dieses Büro sind pausiert.|Les opérations globales ou celles de ce bureau sont suspendues.|Le operazioni globali o di questo ufficio sono sospese.|As operações globais ou deste escritório estão pausadas.|全体またはこのオフィスが停止中です。|전체 또는 이 사무실의 운영이 중지되었습니다.|العمليات العامة أو عمليات هذا المكتب متوقفة مؤقتًا.
筹建授权已失效|Branch grant is no longer valid.|La autorización de sucursal ya no es válida.|Die Niederlassungsbefugnis ist nicht mehr gültig.|La délégation de succursale n’est plus valide.|La delega di filiale non è più valida.|A autorização de filial não está mais válida.|支社開設権限は無効です。|지사 설립 권한이 유효하지 않습니다.|تفويض الفرع لم يعد صالحًا.
请先配置至少一个岗位|Add at least one role first.|Añade primero al menos un puesto.|Legen Sie zuerst mindestens eine Rolle an.|Ajoutez d’abord au moins un poste.|Aggiungi prima almeno un ruolo.|Adicione primeiro pelo menos um cargo.|先に役割を 1 つ以上追加してください。|직무를 먼저 하나 이상 추가하세요.|أضف دورًا واحدًا على الأقل أولًا.
超出筹建授权范围|Branch grant limit exceeded.|Se superó el límite de la autorización.|Grenze der Niederlassungsbefugnis überschritten.|Limite de la délégation dépassée.|Limite della delega superato.|Limite da autorização de filial excedido.|支社開設権限の上限を超えています。|지사 설립 권한 한도를 초과했습니다.|تم تجاوز حدود تفويض الفرع.
超出总部剩余可分配预算|Allocation exceeds available HQ budget.|La asignación supera el presupuesto disponible.|Zuteilung überschreitet das verfügbare Budget der Zentrale.|L’allocation dépasse le budget disponible du siège.|L’assegnazione supera il budget disponibile della sede.|A alocação excede o orçamento disponível da sede.|本社の配分可能予算を超えています。|본사의 배정 가능 예산을 초과했습니다.|يتجاوز التخصيص ميزانية المقر المتاحة.
分公司名称已存在|Branch name already exists.|El nombre de la sucursal ya existe.|Name der Niederlassung bereits vorhanden.|Le nom de la succursale existe déjà.|Il nome della filiale esiste già.|O nome da filial já existe.|支社名は既に存在します。|지사 이름이 이미 존재합니다.|اسم الفرع موجود بالفعل.
办公室已暂停|This office is paused.|Esta oficina está pausada.|Dieses Büro ist pausiert.|Ce bureau est suspendu.|Questo ufficio è sospeso.|Este escritório está pausado.|このオフィスは一時停止中です。|이 사무실의 운영이 중지되었습니다.|هذا المكتب متوقف مؤقتًا.
已达到岗位名额|Role limit reached.|Se alcanzó el límite de puestos.|Rollenlimit erreicht.|Nombre maximal de postes atteint.|Limite di ruoli raggiunto.|Limite de cargos atingido.|役割数が上限に達しました。|직무 수가 한도에 도달했습니다.|تم بلوغ الحد الأقصى للأدوار.
超出办公室岗位预算|The role exceeds the office budget.|El puesto supera el presupuesto de la oficina.|Die Rolle überschreitet das Bürobudget.|Le poste dépasse le budget du bureau.|Il ruolo supera il budget dell’ufficio.|O cargo excede o orçamento do escritório.|役割がオフィス予算を超えています。|직무가 사무실 예산을 초과했습니다.|يتجاوز الدور ميزانية المكتب.
请填写完整的企业官网地址|Enter the full company website address.|Introduce la dirección web completa.|Geben Sie die vollständige Website-Adresse ein.|Saisissez l’adresse complète du site de l’entreprise.|Inserisci l’indirizzo completo del sito aziendale.|Informe o endereço completo do site da empresa.|企業サイトの完全な URL を入力してください。|기업 웹사이트 전체 주소를 입력하세요.|أدخل عنوان موقع الشركة بالكامل.
企业官网无效|Invalid company website.|Sitio web no válido.|Unternehmenswebsite ungültig.|Site de l’entreprise invalide.|Sito aziendale non valido.|Site da empresa inválido.|企業サイトが無効です。|유효하지 않은 기업 웹사이트입니다.|موقع الشركة غير صالح.
已有相同记录|This record already exists.|El registro ya existe.|Dieser Eintrag existiert bereits.|Cette fiche existe déjà.|Questo record esiste già.|Este registro já existe.|同じ記録が既に存在します。|동일한 기록이 이미 존재합니다.|هذا السجل موجود بالفعل.
该状态不支持此操作|Action unavailable in this state.|Acción no disponible en este estado.|Aktion in diesem Zustand nicht möglich.|Action indisponible dans cet état.|Azione non disponibile in questo stato.|Ação indisponível neste estado.|この状態では操作できません。|이 상태에서는 작업할 수 없습니다.|الإجراء غير متاح في هذه الحالة.
该员工已有进行中的任务|This employee already has a running task.|El empleado ya tiene una tarea en curso.|Dieser Mitarbeiter hat bereits eine laufende Aufgabe.|Cet employé a déjà une tâche en cours.|Il dipendente ha già un’attività in corso.|O funcionário já tem uma tarefa em andamento.|この社員には進行中のタスクがあります。|이 직원에게 이미 진행 중인 작업이 있습니다.|لدى هذا الموظف مهمة قيد التنفيذ بالفعل.
发布单已存在|Publication already exists.|La publicación ya existe.|Veröffentlichung existiert bereits.|La publication existe déjà.|La pubblicazione esiste già.|A publicação já existe.|投稿は既に存在します。|게시물이 이미 존재합니다.|المنشور موجود بالفعل.
计划时间无效|Invalid scheduled time.|Hora programada no válida.|Geplante Zeit ungültig.|Heure programmée invalide.|Orario previsto non valido.|Horário programado inválido.|予定時刻が無効です。|유효하지 않은 예약 시간입니다.|الوقت المجدول غير صالح.
发布状态已变化或操作无效|Publication status changed or action unavailable.|Cambió el estado o la acción no está disponible.|Veröffentlichungsstatus geändert oder Aktion nicht verfügbar.|L’état a changé ou l’action n’est plus disponible.|Lo stato è cambiato o l’azione non è disponibile.|O status mudou ou a ação está indisponível.|投稿状態が変わったか、操作できません。|게시 상태가 변경되었거나 작업할 수 없습니다.|تغيرت حالة النشر أو أن الإجراء غير متاح.
尚未到达计划时间|The publication is not due yet.|Aún no es la hora programada.|Die geplante Zeit ist noch nicht erreicht.|L’heure prévue n’est pas encore arrivée.|L’orario previsto non è ancora arrivato.|O horário programado ainda não chegou.|予定時刻に達していません。|아직 예약 시간이 되지 않았습니다.|لم يحن وقت النشر بعد.
服务器处理失败|The operation failed.|La operación falló.|Aktion fehlgeschlagen.|L’opération a échoué.|Operazione non riuscita.|Falha na operação.|処理に失敗しました。|작업에 실패했습니다.|تعذرت العملية.
市场|Market|Mercado|Markt|Marché|Mercato|Mercado|市場|시장|السوق
筹建次数|Setup limit|Límite de aperturas|Aufbaulimit|Limite d’ouvertures|Limite di aperture|Limite de implantações|開設上限|설립 한도|حد التأسيس
岗位名额|Role limit|Límite de puestos|Rollenlimit|Limite de postes|Limite di ruoli|Limite de cargos|役割上限|직무 한도|حد الأدوار
预算上限|Budget limit|Límite presupuestario|Budgetgrenze|Plafond budgétaire|Limite di budget|Limite de orçamento|予算上限|예산 한도|حد الميزانية
分公司预算|Branch budget|Presupuesto de sucursal|Budget der Niederlassung|Budget de la succursale|Budget della filiale|Orçamento da filial|支社予算|지사 예산|ميزانية الفرع
部门|Department|Departamento|Abteilung|Service|Reparto|Departamento|部門|부서|القسم
岗位|Role|Puesto|Rolle|Poste|Ruolo|Cargo|役割|직무|الدور
员工名称|Employee name|Nombre del empleado|Mitarbeitername|Nom de l’employé|Nome del dipendente|Nome do funcionário|社員名|직원 이름|اسم الموظف
职责|Responsibilities|Responsabilidades|Aufgaben|Responsabilités|Responsabilità|Responsabilidades|職務|책임|المسؤوليات
KPI 目标|KPI target|Objetivo del KPI|KPI-Ziel|Objectif du KPI|Obiettivo KPI|Meta do KPI|KPI 目標|KPI 목표|هدف المؤشر
演示结果与核验依据|Demo result and evidence|Resultado de prueba y evidencia|Demo-Ergebnis und Beleg|Résultat de démonstration et justificatif|Esito demo e prova|Resultado de demonstração e evidência|デモ結果と根拠|데모 결과 및 증빙|النتيجة التجريبية والدليل
发布单唯一键|Publication key|Clave de publicación|Veröffentlichungsschlüssel|Clé de publication|Chiave di pubblicazione|Chave de publicação|投稿キー|게시 키|مفتاح النشر
演示账号|Demo account|Cuenta de prueba|Demo-Konto|Compte de démonstration|Account demo|Conta de demonstração|デモアカウント|데모 계정|الحساب التجريبي
演示设备|Demo device|Dispositivo de prueba|Demo-Gerät|Appareil de démonstration|Dispositivo demo|Dispositivo de demonstração|デモ端末|데모 기기|الجهاز التجريبي
素材版本|Asset version|Versión del recurso|Materialversion|Version du contenu|Versione del materiale|Versão do material|素材のバージョン|소재 버전|إصدار المادة
计划时间|Scheduled time|Hora programada|Geplante Zeit|Heure prévue|Orario previsto|Horário programado|予定時刻|예약 시간|الوقت المجدول
部门无效|Invalid department.|Departamento no válido.|Ungültige Abteilung.|Service incorrect.|Reparto non valido.|Departamento inválido.|部門が無効です。|유효하지 않은 부서입니다.|القسم غير صالح.
岗位不属于当前办公室|The role belongs to another office.|El puesto pertenece a otra oficina.|Die Rolle gehört zu einem anderen Büro.|Le poste appartient à un autre bureau.|Il ruolo appartiene a un altro ufficio.|O cargo pertence a outro escritório.|この役割は別のオフィスに所属しています。|다른 사무실에 속한 직무입니다.|الدور يتبع مكتبًا آخر.
任务不属于当前办公室|The task belongs to another office.|La tarea pertenece a otra oficina.|Die Aufgabe gehört zu einem anderen Büro.|La tâche appartient à un autre bureau.|L’attività appartiene a un altro ufficio.|A tarefa pertence a outro escritório.|このタスクは別のオフィスに属しています。|다른 사무실에 속한 작업입니다.|المهمة تتبع مكتبًا آخر.
企业不属于当前办公室|The company belongs to another office.|La empresa pertenece a otra oficina.|Das Unternehmen gehört zu einem anderen Büro.|L’entreprise appartient à un autre bureau.|L’azienda appartiene a un altro ufficio.|A empresa pertence a outro escritório.|この企業は別のオフィスに属しています。|다른 사무실에 속한 기업입니다.|الشركة تتبع مكتبًا آخر.
发布单不属于当前办公室|The publication belongs to another office.|La publicación pertenece a otra oficina.|Die Veröffentlichung gehört zu einem anderen Büro.|La publication appartient à un autre bureau.|La pubblicazione appartiene a un altro ufficio.|A publicação pertence a outro escritório.|この投稿は別のオフィスに属しています。|다른 사무실에 속한 게시물입니다.|المنشور يتبع مكتبًا آخر.
总部可使用全局暂停|Use the global pause for headquarters.|Usa la pausa global para la sede.|Verwenden Sie die globale Pause für die Zentrale.|Utilisez la suspension globale pour le siège.|Usa la pausa globale per la sede.|Use a pausa global para a sede.|本社には全体の一時停止を使用してください。|본사는 전체 일시 중지 기능을 사용하세요.|استخدم الإيقاف العام للمقر.
未知 CRM 类型|Unknown CRM record type.|Tipo de registro CRM desconocido.|Unbekannter CRM-Eintragstyp.|Type de fiche CRM inconnu.|Tipo di record CRM sconosciuto.|Tipo de registro CRM desconhecido.|不明な CRM 記録種別です。|알 수 없는 CRM 기록 유형입니다.|نوع سجل إدارة العملاء غير معروف.
岗位流程|Role workflow|Flujo del puesto|Rollenablauf|Processus du poste|Flusso del ruolo|Fluxo do cargo|役割の手順|직무 절차|سير عمل الدور
交接对象|Handoff recipient|Destinatario del traspaso|Übergabe an|Destinataire du transfert|Destinatario del passaggio|Destinatário da transferência|引き継ぎ先|인계 대상|جهة التسليم
开工前需 CEO 审核|CEO approval required before starting|Requiere aprobación directiva antes de empezar|CEO-Freigabe vor dem Start erforderlich|Validation de la direction avant le démarrage|Serve l’approvazione del CEO prima di iniziare|Requer aprovação do CEO antes de iniciar|開始前に CEO の承認が必要|시작 전 CEO 승인 필요|يلزم اعتماد الرئيس التنفيذي قبل البدء
登记步骤成果|Record step evidence|Registrar evidencia del paso|Schrittbeleg erfassen|Consigner la preuve de l’étape|Registra la prova della fase|Registrar evidência da etapa|手順の根拠を記録|단계 증빙 기록|تسجيل دليل الخطوة
待登记最终成果|Awaiting final result|Resultado final pendiente|Endergebnis ausstehend|Résultat final en attente|Risultato finale in attesa|Resultado final pendente|最終成果の登録待ち|최종 결과 등록 대기|بانتظار تسجيل النتيجة النهائية
请先完成全部步骤|Complete all steps first.|Completa todos los pasos primero.|Schließen Sie zuerst alle Schritte ab.|Terminez toutes les étapes d’abord.|Completa prima tutte le fasi.|Conclua todas as etapas primeiro.|先にすべての手順を完了してください。|모든 단계를 먼저 완료하세요.|أكمل كل الخطوات أولًا.
已交接|Handed off|Transferido|Übergeben|Transféré|Trasferito|Transferido|引き継ぎ済み|인계됨|تم التسليم
创建交接任务|Create handoff task|Crear tarea de traspaso|Übergabeaufgabe erstellen|Créer une tâche de transfert|Crea attività di passaggio|Criar tarefa de transferência|引き継ぎタスクを作成|인계 작업 만들기|إنشاء مهمة تسليم
查看上游成果|View source results|Ver resultados de origen|Ursprungsergebnisse anzeigen|Voir les résultats sources|Vedi risultati di origine|Ver resultados de origem|前工程の成果を表示|이전 단계 결과 보기|عرض نتائج المهمة الأصلية
查看下游任务|View follow-on task|Ver tarea siguiente|Folgeaufgabe anzeigen|Voir la tâche suivante|Vedi attività successiva|Ver tarefa seguinte|後続タスクを表示|후속 작업 보기|عرض المهمة التالية
岗位配置|Role configuration|Configurar puestos|Rollen konfigurieren|Configurer les postes|Configurare i ruoli|Configurar cargos|役割の設定|직무 설정|إعداد الأدوار
派单与培训|Task routing and training|Asignación y formación|Zuweisung und Schulung|Affectation et formation|Assegnazione e formazione|Distribuição e treinamento|タスクの割当と研修|작업 배정 및 교육|توزيع المهام والتدريب
绩效证据清单|Performance evidence list|Lista de evidencias de rendimiento|Leistungsnachweise|Liste des preuves de performance|Elenco prove di prestazione|Lista de evidências de desempenho|実績根拠の一覧|성과 증빙 목록|قائمة أدلة الأداء
市场目标拆解|Break down market goals|Desglosar metas de mercado|Marktziele aufteilen|Décomposer les objectifs de marché|Suddividere gli obiettivi di mercato|Detalhar metas de mercado|市場目標の分解|시장 목표 세분화|تفصيل أهداف السوق
质量与预算复核|Review quality and budget|Revisar calidad y presupuesto|Qualität und Budget prüfen|Contrôler qualité et budget|Verificare qualità e budget|Revisar qualidade e orçamento|品質と予算の確認|품질 및 예산 검토|مراجعة الجودة والميزانية
经营计划与复盘|Operating plan and review|Plan operativo y balance|Betriebsplan und Auswertung|Plan d’activité et bilan|Piano operativo e consuntivo|Plano operacional e balanço|事業計画と振り返り|운영 계획 및 회고|خطة التشغيل والمراجعة
进口商去重与核验|Deduplicate and verify importers|Depurar y verificar importadores|Importeure abgleichen und prüfen|Dédoublonner et vérifier les importateurs|Deduplicare e verificare gli importatori|Deduplicar e verificar importadores|輸入業者の重複排除と確認|수입업체 중복 제거 및 검증|إزالة تكرار المستوردين والتحقق منهم
进口商证据清单|Importer evidence list|Lista de evidencias de importadores|Nachweise zu Importeuren|Liste des preuves sur les importateurs|Elenco prove sugli importatori|Lista de evidências dos importadores|輸入業者の根拠一覧|수입업체 증빙 목록|قائمة أدلة المستوردين
官网与经营范围核验|Verify website and business scope|Verificar web y actividad|Website und Geschäftsbereich prüfen|Vérifier site et activité|Verificare sito e attività|Verificar site e atividade|公式サイトと事業範囲の確認|사이트 및 사업 범위 검증|التحقق من الموقع ونطاق النشاط
产品渠道与 OEM 匹配|Assess product, channel and OEM fit|Evaluar encaje de producto, canal y OEM|Produkt-, Kanal- und OEM-Eignung prüfen|Évaluer l’adéquation produit, canal et OEM|Valutare compatibilità di prodotti, canali e OEM|Avaliar adequação de produto, canal e OEM|製品・チャネル・OEM の適合性を確認|제품, 채널 및 OEM 적합성 평가|تقييم ملاءمة المنتج والقنوات وOEM
企业背调报告|Company research report|Informe de investigación empresarial|Unternehmensrecherchebericht|Rapport de recherche sur l’entreprise|Rapporto di ricerca aziendale|Relatório de pesquisa da empresa|企業調査レポート|기업 조사 보고서|تقرير أبحاث الشركة
采购岗位筛选|Screen procurement roles|Filtrar puestos de compras|Einkaufsfunktionen auswählen|Sélectionner les fonctions achats|Selezionare i ruoli acquisti|Filtrar cargos de compras|調達職種の選定|구매 직책 선별|فرز وظائف المشتريات
商务联系方式与来源核验|Verify business contacts and sources|Verificar contactos comerciales y fuentes|Geschäftskontakte und Quellen prüfen|Vérifier contacts professionnels et sources|Verificare contatti aziendali e fonti|Verificar contatos comerciais e fontes|業務連絡先と出典の確認|업무 연락처 및 출처 검증|التحقق من جهات الاتصال التجارية والمصادر
合规商务联系人清单|Compliant business contact list|Lista de contactos comerciales conformes|Liste regelkonformer Geschäftskontakte|Liste de contacts professionnels conformes|Elenco contatti aziendali conformi|Lista de contatos comerciais conformes|適正な取引先連絡先一覧|준수 요건을 충족한 연락처 목록|قائمة جهات اتصال تجارية متوافقة
客户需求与许可核查|Check needs and contact permission|Comprobar necesidades y permiso de contacto|Kundenbedarf und Kontaktfreigabe prüfen|Vérifier besoins et autorisation de contact|Verificare esigenze e autorizzazione al contatto|Verificar necessidades e autorização de contato|顧客ニーズと連絡許可の確認|고객 요구 및 연락 권한 확인|التحقق من الاحتياجات وإذن التواصل
开发信草稿与询盘分类|Draft outreach and classify inquiries|Redactar contacto y clasificar consultas|Akquise entwerfen und Anfragen einordnen|Rédiger la prospection et classer les demandes|Preparare il contatto e classificare le richieste|Redigir prospecção e classificar consultas|営業文案の作成と問い合わせ分類|영업 문안 작성 및 문의 분류|إعداد مسودة التواصل وتصنيف الاستفسارات
审核稿与高意向询盘清单|Drafts for review and high-intent inquiries|Borradores para revisión y consultas prioritarias|Prüfentwürfe und Anfragen mit hoher Kaufabsicht|Brouillons à valider et demandes à forte intention|Bozze da esaminare e richieste ad alta intenzione|Rascunhos para revisão e consultas de alta intenção|審査用文案と有望な問い合わせ一覧|검토용 초안 및 우선 문의 목록|مسودات للمراجعة واستفسارات عالية الاهتمام
目录样品与报价整理|Organize catalogs, samples and quotes|Organizar catálogos, muestras y cotizaciones|Kataloge, Muster und Angebote ordnen|Organiser catalogues, échantillons et devis|Organizzare cataloghi, campioni e preventivi|Organizar catálogos, amostras e orçamentos|カタログ・サンプル・見積もりの整理|카탈로그, 샘플, 견적 정리|تنظيم الكتالوجات والعينات وعروض الأسعار
交付节点跟进|Track delivery milestones|Dar seguimiento a hitos de entrega|Liefermeilensteine verfolgen|Suivre les jalons de livraison|Seguire le tappe di consegna|Acompanhar marcos de entrega|納品マイルストーンの追跡|납품 일정 추적|متابعة مراحل التسليم
CRM 跟单记录|CRM follow-up record|Registro de seguimiento en CRM|CRM-Nachverfolgung|Suivi dans le CRM|Registro di follow-up CRM|Registro de acompanhamento no CRM|CRM フォロー記録|CRM 후속 관리 기록|سجل المتابعة في إدارة العملاء
竞品渠道与展会采集|Gather competitor, channel and trade-show data|Recopilar datos de competencia, canales y ferias|Wettbewerbs-, Kanal- und Messedaten sammeln|Collecter les données sur concurrents, canaux et salons|Raccogliere dati su concorrenti, canali e fiere|Coletar dados de concorrentes, canais e feiras|競合・チャネル・展示会情報の収集|경쟁사, 채널 및 전시회 정보 수집|جمع بيانات المنافسين والقنوات والمعارض
信号去重与来源核验|Deduplicate signals and verify sources|Depurar señales y verificar fuentes|Signale abgleichen und Quellen prüfen|Dédoublonner les signaux et vérifier les sources|Deduplicare i segnali e verificare le fonti|Deduplicar sinais e verificar fontes|情報の重複排除と出典確認|신호 중복 제거 및 출처 검증|إزالة تكرار المؤشرات والتحقق من المصادر
市场情报简报|Market intelligence brief|Resumen de inteligencia de mercado|Markt-Informationsbrief|Note de veille marché|Sintesi di intelligence di mercato|Resumo de inteligência de mercado|市場情報の要約|시장 정보 요약|موجز معلومات السوق
产品素材与授权核查|Check product assets and usage rights|Verificar materiales y derechos de uso|Produktmaterial und Nutzungsrechte prüfen|Vérifier les contenus et droits d’usage|Verificare materiali e diritti d’uso|Verificar materiais e direitos de uso|製品素材と利用許可の確認|제품 소재 및 사용 권한 확인|التحقق من مواد المنتج وحقوق الاستخدام
图片与视频制稿|Draft images and video|Preparar imágenes y vídeos|Bild- und Videoentwürfe erstellen|Préparer images et vidéos|Preparare immagini e video|Preparar imagens e vídeos|画像・動画の下案作成|이미지 및 영상 초안 제작|إعداد مسودات الصور والفيديو
可审阅素材包|Asset package for review|Paquete de materiales para revisión|Materialpaket zur Prüfung|Dossier de contenus à valider|Pacchetto materiali da revisionare|Pacote de materiais para revisão|審査用の素材一式|검토용 소재 패키지|حزمة مواد للمراجعة
渠道与内容排期|Plan channels and content schedule|Planificar canales y contenidos|Kanäle und Inhalte planen|Planifier canaux et contenus|Pianificare canali e contenuti|Planejar canais e conteúdo|チャネルと投稿予定の策定|채널 및 콘텐츠 일정 계획|تخطيط القنوات وجدولة المحتوى
账号许可与素材版本核查|Verify account permission and asset versions|Verificar permisos y versiones|Kontofreigabe und Materialversionen prüfen|Vérifier autorisations et versions des contenus|Verificare autorizzazioni e versioni|Verificar permissões e versões|アカウント権限と素材版の確認|계정 권한 및 소재 버전 검증|التحقق من إذن الحساب وإصدارات المواد
待发布排期与复盘记录|Publishing schedule and review log|Calendario de publicación y registro de revisión|Veröffentlichungsplan und Auswertung|Planning de publication et bilan|Calendario di pubblicazione e consuntivo|Calendário de publicação e registro de revisão|投稿予定と振り返り記録|게시 일정 및 회고 기록|جدول النشر وسجل المراجعة
筹建权限与预算核查|Check setup authorization and budget|Verificar autorización y presupuesto|Aufbaubefugnis und Budget prüfen|Vérifier délégation et budget d’ouverture|Verificare delega e budget di apertura|Verificar autorização e orçamento da implantação|開設権限と予算の確認|설립 권한 및 예산 확인|التحقق من تفويض التأسيس والميزانية
岗位与资源配置|Allocate roles and resources|Asignar puestos y recursos|Rollen und Ressourcen zuordnen|Attribuer postes et ressources|Assegnare ruoli e risorse|Alocar cargos e recursos|役割とリソースの割当|직무 및 리소스 배정|تخصيص الأدوار والموارد
开业验收与经营档案|Opening checklist and operating records|Lista de apertura y registros operativos|Eröffnungscheckliste und Betriebsakte|Liste d’ouverture et dossiers d’activité|Lista di apertura e registri operativi|Lista de abertura e registros operacionais|開業確認と業務記録|개업 점검 및 운영 기록|قائمة افتتاح الفرع وسجلات التشغيل
设备账号与排期确认|Confirm device, account and schedule|Confirmar dispositivo, cuenta y horario|Gerät, Konto und Termin bestätigen|Confirmer appareil, compte et horaire|Confermare dispositivo, account e orario|Confirmar dispositivo, conta e horário|端末・アカウント・予定の確認|기기, 계정 및 일정 확인|تأكيد الجهاز والحساب والجدول
授权素材或草稿就绪|Prepare authorized assets or draft|Preparar material autorizado o borrador|Freigegebenes Material oder Entwurf vorbereiten|Préparer les contenus autorisés ou le brouillon|Preparare materiali autorizzati o bozza|Preparar materiais autorizados ou rascunho|許可済み素材または下書きの準備|승인된 소재 또는 초안 준비|تجهيز المواد المعتمدة أو المسودة
模拟回执与异常记录|Simulated receipts and issue log|Recibos simulados y registro de incidencias|Testbelege und Störungsprotokoll|Reçus simulés et journal d’incidents|Ricevute simulate e registro anomalie|Recibos simulados e registro de ocorrências|模擬受領と異常の記録|모의 응답 및 오류 기록|الإيصالات المحاكاة وسجل المشكلات
需求与故障定位|Clarify requirements and diagnose issues|Aclarar requisitos y diagnosticar incidencias|Anforderungen klären und Fehler lokalisieren|Clarifier les besoins et diagnostiquer les incidents|Chiarire i requisiti e diagnosticare i guasti|Esclarecer requisitos e diagnosticar problemas|要件の整理と障害の特定|요구 사항 정리 및 장애 진단|توضيح المتطلبات وتشخيص المشكلات
开发与测试验证|Develop and verify with tests|Desarrollar y verificar con pruebas|Entwickeln und durch Tests prüfen|Développer et vérifier par des tests|Sviluppare e verificare con test|Desenvolver e verificar com testes|実装とテスト検証|개발 및 테스트 검증|التطوير والتحقق بالاختبارات
变更说明与回滚方案|Change notes and rollback plan|Notas de cambio y plan de reversión|Änderungshinweise und Rücksetzplan|Notes de modification et plan de retour arrière|Note di modifica e piano di ripristino|Notas de mudança e plano de reversão|変更内容と切り戻し計画|변경 설명 및 롤백 계획|ملاحظات التغيير وخطة التراجع
费用归集与对账|Collect and reconcile expenses|Recopilar y conciliar gastos|Ausgaben erfassen und abstimmen|Recenser et rapprocher les dépenses|Raccogliere e riconciliare le spese|Consolidar e conciliar despesas|費用集計と照合|비용 집계 및 대사|جمع المصروفات وتسويتها
投入产出与预算分析|Analyze returns and budget|Analizar rendimientos y presupuesto|Erträge und Budget analysieren|Analyser rendement et budget|Analizzare rendimenti e budget|Analisar retornos e orçamento|費用対効果と予算の分析|투입 대비 성과 및 예산 분석|تحليل العائد والميزانية
费用报表与预警清单|Expense report and alerts|Informe de gastos y alertas|Kostenbericht und Warnungen|Rapport de dépenses et alertes|Rapporto spese e avvisi|Relatório de despesas e alertas|費用レポートと警告一覧|비용 보고서 및 경보 목록|تقرير المصروفات والتنبيهات
核对德语市场需求|Review German-language market needs|Revisar necesidades del mercado germanófono|Bedarf im deutschsprachigen Markt prüfen|Analyser les besoins du marché germanophone|Verificare le esigenze del mercato germanofono|Revisar necessidades do mercado germanófono|ドイツ語圏市場の需要を確認|독일어권 시장 수요 검토|مراجعة احتياجات السوق الناطق بالألمانية
草拟本地化内容|Draft localized content|Redactar contenido localizado|Lokalisierte Inhalte entwerfen|Rédiger du contenu localisé|Redigere contenuti localizzati|Redigir conteúdo localizado|ローカライズ原稿を作成|현지화 콘텐츠 초안 작성|إعداد مسودة محتوى موطّن
德语内容简报|German content brief|Resumen de contenido alemán|Briefing zu deutschen Inhalten|Note de contenu en allemand|Brief dei contenuti in tedesco|Resumo de conteúdo em alemão|ドイツ語コンテンツ企画書|독일어 콘텐츠 요약|موجز المحتوى الألماني
为德语市场准备本地化内容和用词说明。|Prepare localized content and terminology notes for German-language markets.|Prepara contenido localizado y notas terminológicas para mercados germanófonos.|Lokalisierte Inhalte und Begriffshinweise für deutschsprachige Märkte erstellen.|Préparer le contenu localisé et les notes terminologiques pour les marchés germanophones.|Prepara contenuti localizzati e note terminologiche per i mercati germanofoni.|Prepare conteúdo localizado e notas de terminologia para mercados germanófonos.|ドイツ語圏向けのコンテンツと用語メモを作成します。|독일어권 시장용 콘텐츠와 용어 안내를 준비합니다.|أعد محتوى موطّنًا وملاحظات مصطلحية للأسواق الناطقة بالألمانية.
按交付物匹配岗位|Match role by deliverable|Asignar puesto según entregable|Rolle nach Ergebnis zuordnen|Associer un poste au livrable|Abbina ruolo al risultato|Associar cargo à entrega|成果物から担当を選ぶ|산출물에 맞는 직무 선택|مطابقة الدور حسب المخرج
手动选择|Choose manually|Elegir manualmente|Manuell wählen|Choisir manuellement|Scegli manualmente|Escolher manualmente|手動選択|직접 선택|اختيار يدوي
交接条件|Handoff criteria|Requisitos de traspaso|Übergabekriterien|Conditions de transfert|Requisiti di passaggio|Requisitos de transferência|引き継ぎ条件|인계 조건|شروط التسليم
请确认已满足交接条件|Confirm the handoff criteria first.|Confirma primero los requisitos de traspaso.|Bestätigen Sie zuerst die Übergabekriterien.|Confirmez d’abord les conditions de transfert.|Conferma prima i requisiti di passaggio.|Confirme primeiro os requisitos de transferência.|先に引き継ぎ条件を確認してください。|인계 조건을 먼저 확인하세요.|أكد شروط التسليم أولًا.
已核对并满足交接条件|I verified that the handoff criteria are met|Verifiqué que se cumplen los requisitos|Ich habe die Übergabekriterien geprüft und bestätigt|J’ai vérifié que les conditions de transfert sont remplies|Ho verificato che i requisiti di passaggio sono soddisfatti|Verifiquei que os requisitos de transferência foram atendidos|引き継ぎ条件を満たすことを確認しました|인계 조건을 충족하는지 확인했습니다|تحققت من استيفاء شروط التسليم
已审批手机发布排期|Approved mobile publishing schedule|Calendario aprobado de publicación móvil|Freigegebener mobiler Veröffentlichungsplan|Planning mobile validé|Calendario mobile approvato|Calendário móvel aprovado|承認済みモバイル投稿予定|승인된 모바일 게시 일정|جدول النشر عبر الهاتف المعتمد
进口商已去重，并附可追溯的贸易来源。|Importers are deduplicated and have traceable trade sources.|Los importadores están depurados y tienen fuentes comerciales trazables.|Importeure sind abgeglichen und haben nachvollziehbare Handelsquellen.|Les importateurs sont dédoublonnés et les sources commerciales traçables.|Gli importatori sono deduplicati e le fonti commerciali tracciabili.|Importadores sem duplicatas e com fontes comerciais rastreáveis.|輸入業者の重複を除き、追跡できる貿易出典を添えます。|중복 없이 추적 가능한 무역 출처를 첨부합니다.|أزيل تكرار المستوردين وأُرفقت مصادر تجارية قابلة للتتبع.
企业已通过目标市场与产品匹配核验。|The company matches the target market and product criteria.|La empresa cumple los criterios de mercado y producto.|Das Unternehmen erfüllt die Markt- und Produktkriterien.|L’entreprise répond aux critères de marché et de produit.|L’azienda soddisfa i criteri di mercato e prodotto.|A empresa atende aos critérios de mercado e produto.|企業と対象市場・製品の適合を確認済みです。|기업의 목표 시장 및 제품 적합성을 확인했습니다.|تطابق الشركة معايير السوق المستهدفة والمنتج.
已核验商务身份和来源。联系许可由业务员另行检查。|Business identity and sources are verified. Sales checks contact permission separately.|Identidad y fuentes verificadas. Ventas comprueba el permiso de contacto por separado.|Geschäftsidentität und Quellen sind geprüft. Der Vertrieb prüft die Kontaktfreigabe separat.|L’identité professionnelle et les sources sont vérifiées. Les ventes contrôlent séparément l’autorisation de contact.|Identità aziendale e fonti verificate. Le vendite controllano a parte il permesso di contatto.|Identidade comercial e fontes verificadas. Vendas verifica a permissão de contato separadamente.|業務上の身元と出典は確認済みです。営業が別途連絡許可を確認します。|업무 신원과 출처를 검증했습니다. 연락 권한은 영업이 따로 확인합니다.|تم التحقق من الهوية المهنية والمصادر. يتحقق فريق المبيعات من إذن التواصل بشكل مستقل.
仅移交已确认的高意向询盘、客户需求和下一步。|Transfer only confirmed high-intent inquiries, customer needs and next steps.|Transfiere solo consultas prioritarias confirmadas, necesidades y próximos pasos.|Nur bestätigte Anfragen mit hoher Kaufabsicht, Kundenbedarf und nächste Schritte übergeben.|Transférez uniquement les demandes confirmées à forte intention, les besoins et les suites.|Trasferisci solo richieste confermate ad alta intenzione, esigenze e prossimi passi.|Transfira apenas consultas confirmadas de alta intenção, necessidades e próximos passos.|有望と確認済みの問い合わせ、顧客ニーズ、次の対応のみ引き継ぎます。|확인된 우선 문의, 고객 요구 및 다음 단계만 인계합니다.|سلّم فقط الاستفسارات المؤكدة عالية الاهتمام واحتياجات العميل والخطوة التالية.
CRM 已记录样品、报价、节点和待处理风险。|The CRM records samples, quotes, milestones and open risks.|El CRM registra muestras, cotizaciones, hitos y riesgos abiertos.|Muster, Angebote, Meilensteine und offene Risiken sind im CRM erfasst.|Le CRM contient les échantillons, devis, jalons et risques ouverts.|Il CRM registra campioni, preventivi, tappe e rischi aperti.|O CRM registra amostras, orçamentos, marcos e riscos em aberto.|CRM にサンプル、見積もり、節目、未解決リスクを記録済みです。|CRM에 샘플, 견적, 일정 및 미해결 위험을 기록했습니다.|سُجلت العينات والعروض والمراحل والمخاطر المفتوحة في نظام العملاء.
情报附可追溯来源，并说明业务影响。|Include traceable sources and explain the business impact.|Incluye fuentes trazables y explica el impacto comercial.|Nachvollziehbare Quellen und Geschäftsauswirkungen angeben.|Joignez les sources traçables et précisez l’impact commercial.|Includi fonti tracciabili e spiega l’impatto aziendale.|Inclua fontes rastreáveis e explique o impacto comercial.|追跡可能な出典と事業への影響を記載します。|추적 가능한 출처와 사업 영향을 기재합니다.|أرفق مصادر قابلة للتتبع واشرح الأثر التجاري.
已确认素材版本、使用权和产品信息。|Asset versions, usage rights and product information are confirmed.|Versiones, derechos de uso e información del producto confirmados.|Materialversionen, Nutzungsrechte und Produktangaben sind bestätigt.|Versions, droits d’usage et informations produit sont confirmés.|Versioni, diritti d’uso e informazioni sul prodotto sono confermati.|Versões, direitos de uso e informações do produto foram confirmados.|素材版、利用権、製品情報を確認済みです。|소재 버전, 사용 권한 및 제품 정보를 확인했습니다.|تم تأكيد إصدارات المواد وحقوق الاستخدام ومعلومات المنتج.
仅移交经审批的手机发布排期，包含账号、素材版本和时间。|Transfer only approved mobile schedules with account, asset version and time.|Transfiere solo calendarios aprobados con cuenta, versión y hora.|Nur freigegebene Mobilpläne mit Konto, Materialversion und Uhrzeit übergeben.|Transférez uniquement le planning mobile validé avec compte, version et heure.|Trasferisci solo calendari mobile approvati con account, versione e ora.|Transfira apenas calendários móveis aprovados com conta, versão e horário.|承認済みのモバイル投稿予定にアカウント、素材版、時刻を添えて引き継ぎます。|계정, 소재 버전 및 시간이 포함된 승인된 모바일 일정만 인계합니다.|سلّم فقط جدول الهاتف المعتمد مع الحساب وإصدار المادة والوقت.
考核月份|Assessment month|Mes de evaluación|Bewertungsmonat|Mois d’évaluation|Mese di valutazione|Mês da avaliação|評価月|평가 월|شهر التقييم
岗位考核|Role assessment|Evaluación del puesto|Rollenbewertung|Évaluation du poste|Valutazione del ruolo|Avaliação do cargo|役割評価|직무 평가|تقييم الدور
实绩须附证据，全部指标录齐后计算总分|Attach evidence to each result. The total is shown when all metrics are recorded.|Adjunta evidencia a cada resultado. El total se muestra al completar los indicadores.|Ergebnisse belegen. Die Gesamtpunktzahl erscheint bei vollständigen Kennzahlen.|Justifiez chaque résultat. Le total s’affiche lorsque tous les indicateurs sont saisis.|Allega prove a ogni risultato. Il totale appare dopo la registrazione di tutti gli indicatori.|Anexe evidências a cada resultado. O total aparece após registrar todos os indicadores.|各実績に根拠を添付し、全指標の入力後に総合点を表示します。|각 실적에 증빙을 첨부하세요. 모든 지표를 입력하면 총점이 표시됩니다.|أرفق دليلًا بكل نتيجة. يظهر المجموع بعد تسجيل جميع المؤشرات.
目标值|Target|Meta|Zielwert|Objectif|Obiettivo|Meta|目標値|목표값|الهدف
权重|Weight|Peso|Gewicht|Pondération|Peso|Peso|配点|가중치|الوزن
实际值|Actual|Valor real|Istwert|Résultat|Valore effettivo|Realizado|実績値|실제값|القيمة الفعلية
待登记实绩|Awaiting results|Resultados pendientes|Ergebnis ausstehend|Résultat en attente|Risultato in attesa|Resultado pendente|実績入力待ち|실적 등록 대기|بانتظار تسجيل النتائج
登记实绩|Record actual|Registrar resultado|Istwert erfassen|Saisir le résultat|Registra il risultato|Registrar resultado|実績を入力|실적 등록|تسجيل النتيجة
暂无考核指标|No assessment metrics|Sin indicadores de evaluación|Keine Bewertungskennzahlen|Aucun indicateur d’évaluation|Nessun indicatore|Sem indicadores de avaliação|評価指標なし|평가 지표 없음|لا توجد مؤشرات تقييم
使用岗位标准任务|Use standard role task|Usar tarea estándar del puesto|Standardaufgabe der Rolle verwenden|Utiliser la tâche standard du poste|Usa attività standard del ruolo|Usar tarefa padrão do cargo|役割の標準タスクを使用|직무 표준 작업 사용|استخدم المهمة القياسية للدور
该岗位暂无标准任务|This role has no standard task.|Este puesto no tiene tarea estándar.|Diese Rolle hat keine Standardaufgabe.|Ce poste n’a pas de tâche standard.|Questo ruolo non ha un’attività standard.|Este cargo não tem tarefa padrão.|この役割に標準タスクはありません。|이 직무에는 표준 작업이 없습니다.|لا توجد مهمة قياسية لهذا الدور.
任务范围|Task scope|Alcance de la tarea|Aufgabenbereich|Périmètre de la tâche|Ambito dell’attività|Escopo da tarefa|タスク範囲|작업 범위|نطاق المهمة
任务范围（选填）|Task scope (optional)|Alcance de la tarea (opcional)|Aufgabenbereich (optional)|Périmètre de la tâche (facultatif)|Ambito dell’attività (facoltativo)|Escopo da tarefa (opcional)|タスク範囲（任意）|작업 범위(선택)|نطاق المهمة (اختياري)
未通过|Failed|No aprobado|Nicht bestanden|Non validé|Non superato|Não aprovado|不合格|미통과|لم يجتز
请选择|Select an option|Selecciona una opción|Option auswählen|Choisissez une option|Seleziona un’opzione|Selecione uma opção|選択してください|선택하세요|اختر خيارًا
当前考核月份已变更|The assessment month has changed.|El mes de evaluación ha cambiado.|Der Bewertungsmonat hat sich geändert.|Le mois d’évaluation a changé.|Il mese di valutazione è cambiato.|O mês da avaliação mudou.|評価月が変わりました。|평가 월이 변경되었습니다.|تغير شهر التقييم.
考核实际值无效|Invalid assessment result.|Resultado de evaluación inválido.|Ungültiger Bewertungswert.|Résultat d’évaluation invalide.|Risultato di valutazione non valido.|Resultado de avaliação inválido.|評価実績が無効です。|평가 실적이 유효하지 않습니다.|نتيجة التقييم غير صالحة.
已登记岗位实绩|Role result recorded|Resultado del puesto registrado|Rollenergebnis erfasst|Résultat du poste enregistré|Risultato del ruolo registrato|Resultado do cargo registrado|役割の実績を記録済み|직무 실적 기록됨|تم تسجيل نتيجة الدور
配置完整率|Configuration completeness|Configuración completa|Konfigurationsvollständigkeit|Configuration complète|Completezza configurazione|Completude da configuração|設定完全率|설정 완전성|اكتمال الإعداد
派单及时率|On-time assignment|Asignación a tiempo|Pünktliche Zuweisung|Affectations à temps|Assegnazioni puntuali|Atribuições no prazo|割当の定時率|작업 배정 적시율|الإسناد في الموعد
评分证据完整率|Scoring evidence completeness|Evidencia de puntuación completa|Vollständige Bewertungsnachweise|Justificatifs de notation complets|Completezza prove di punteggio|Completude de evidências da nota|評価根拠の完全率|평가 증빙 완전성|اكتمال أدلة التقييم
预算配置准确率|Budget setup accuracy|Precisión de configuración del presupuesto|Genauigkeit der Budgetkonfiguration|Exactitude de la configuration budgétaire|Accuratezza configurazione budget|Precisão da configuração do orçamento|予算設定精度|예산 설정 정확도|دقة إعداد الميزانية
及时交付率|On-time delivery|Entregas a tiempo|Termingerechte Lieferung|Livraisons à temps|Consegne puntuali|Entregas no prazo|期限内納品率|정시 납품률|التسليم في الموعد
质量抽检通过率|Sample quality pass rate|Aprobación de calidad en muestras|Qualitätsstichprobe bestanden|Réussite des contrôles qualité|Superamento verifiche qualità|Aprovação em amostras de qualidade|品質抜取検査合格率|품질 표본 검사 통과율|معدل اجتياز فحص الجودة بالعينة
预算达标|Budget met|Presupuesto cumplido|Budget eingehalten|Budget respecté|Budget rispettato|Orçamento cumprido|予算遵守|예산 준수|الالتزام بالميزانية
调查企业数|Companies investigated|Empresas investigadas|Untersuchte Unternehmen|Entreprises étudiées|Aziende esaminate|Empresas investigadas|調査企業数|조사 기업 수|عدد الشركات التي جرى بحثها
来源完整率|Source completeness|Fuentes completas|Quellenvollständigkeit|Sources complètes|Completezza fonti|Completude das fontes|出典完全率|출처 완전성|اكتمال المصادر
品类准确率|Category accuracy|Precisión de categoría|Kategoriengenauigkeit|Exactitude des catégories|Accuratezza categorie|Precisão das categorias|分類精度|품목 분류 정확도|دقة التصنيف
去重率|Deduplication rate|Tasa de deduplicación|Deduplizierungsrate|Taux de dédoublonnage|Tasso di deduplicazione|Taxa de deduplicação|重複排除率|중복 제거율|معدل إزالة التكرار
抽检准确率|Sample audit accuracy|Precisión en auditoría por muestreo|Stichprobengenauigkeit|Exactitude des contrôles par sondage|Accuratezza del campione|Precisão na amostragem|抜取検査精度|표본 검사 정확도|دقة التدقيق بالعينة
重复率|Duplicate rate|Tasa de duplicados|Duplikatquote|Taux de doublons|Tasso di duplicati|Taxa de duplicatas|重複率|중복률|معدل التكرار
合格商务联系人|Qualified business contacts|Contactos comerciales calificados|Qualifizierte Geschäftskontakte|Contacts professionnels qualifiés|Contatti aziendali qualificati|Contatos comerciais qualificados|適格な取引先担当者|적격 비즈니스 연락처|جهات الاتصال التجارية المؤهلة
联系人验证率|Contact verification rate|Tasa de verificación de contactos|Kontaktprüfquote|Taux de vérification des contacts|Tasso di verifica contatti|Taxa de verificação de contatos|連絡先確認率|연락처 검증률|معدل التحقق من جهات الاتصال
岗位准确率|Role accuracy|Precisión del puesto|Genauigkeit der Rollenangabe|Exactitude des fonctions|Accuratezza dei ruoli|Precisão dos cargos|職種判定精度|직책 식별 정확도|دقة تحديد الدور
合格开发信草稿|Qualified outreach drafts|Borradores comerciales calificados|Geeignete Akquiseentwürfe|Brouillons de prospection qualifiés|Bozze di contatto qualificate|Rascunhos de prospecção qualificados|適格な営業メール案|적격 영업 메일 초안|مسودات التواصل المؤهلة
审核通过率|Approval rate|Tasa de aprobación|Freigabequote|Taux de validation|Tasso di approvazione|Taxa de aprovação|承認率|승인율|معدل الموافقة
回复及时率|On-time responses|Respuestas a tiempo|Rechtzeitige Antworten|Réponses à temps|Risposte puntuali|Respostas no prazo|期限内返信率|정시 응답률|الردود في الموعد
高意向询盘移交及时率|On-time high-intent handoff|Traspaso puntual de consultas prioritarias|Pünktliche Übergabe priorisierter Anfragen|Transfert ponctuel des demandes prioritaires|Passaggio puntuale delle richieste prioritarie|Transferência no prazo de consultas prioritárias|有望案件の期限内移管率|우선 문의 적시 인계율|تسليم الاستفسارات ذات الأولوية في الموعد
到期任务完成率|Due task completion rate|Tasa de cierre de tareas vencidas|Erledigung fälliger Aufgaben|Achèvement des tâches dues|Completamento attività in scadenza|Conclusão de tarefas com prazo|期限到来タスクの完了率|기한 도래 작업 완료율|معدل إنجاز المهام المستحقة
记录完整率|Record completeness|Registros completos|Vollständigkeit der Einträge|Dossiers complets|Completezza dei registri|Completude dos registros|記録完全率|기록 완전성|اكتمال السجلات
报价移交及时率|On-time quote handoff|Traspaso de cotizaciones a tiempo|Pünktliche Angebotsübergabe|Transfert des devis à temps|Passaggio puntuale dei preventivi|Transferência de orçamentos no prazo|見積もりの期限内移管率|견적 적시 인계율|تسليم عروض الأسعار في الموعد
市场周报|Weekly market reports|Informes semanales de mercado|Marktwochenberichte|Rapports de marché hebdomadaires|Rapporti di mercato settimanali|Relatórios semanais de mercado|市場週報|시장 주간 보고서|تقارير السوق الأسبوعية
高价值情报|High-value insights|Información de alto valor|Wertvolle Erkenntnisse|Informations à forte valeur|Informazioni di alto valore|Informações de alto valor|高価値情報|고가치 인사이트|معلومات عالية القيمة
证据准确率|Evidence accuracy|Precisión de la evidencia|Beleggenauigkeit|Exactitude des preuves|Accuratezza delle prove|Precisão das evidências|根拠精度|증빙 정확도|دقة الأدلة
审核通过图片|Approved images|Imágenes aprobadas|Freigegebene Bilder|Images validées|Immagini approvate|Imagens aprovadas|承認済み画像|승인된 이미지|الصور المعتمدة
审核通过视频|Approved videos|Vídeos aprobados|Freigegebene Videos|Vidéos validées|Video approvati|Vídeos aprovados|承認済み動画|승인된 영상|مقاطع الفيديو المعتمدة
素材合规率|Asset compliance|Cumplimiento de materiales|Materialkonformität|Conformité des contenus|Conformità materiali|Conformidade dos materiais|素材適合率|소재 준수율|امتثال المواد
一次通过率|First-pass approval rate|Aprobación al primer intento|Freigabe im ersten Durchlauf|Validation au premier passage|Approvazione al primo tentativo|Aprovação na primeira análise|初回承認率|첫 검토 승인율|القبول من المحاولة الأولى
内容排期数|Scheduled content count|Contenidos programados|Geplante Inhalte|Contenus planifiés|Contenuti pianificati|Conteúdos agendados|投稿予定数|콘텐츠 예약 수|عدد المحتويات المجدولة
发布成功率|Publishing success rate|Tasa de publicación exitosa|Erfolgsquote der Veröffentlichung|Taux de réussite des publications|Successo di pubblicazione|Taxa de publicação bem-sucedida|投稿成功率|게시 성공률|معدل نجاح النشر
周复盘数|Weekly review count|Revisiones semanales|Wochenauswertungen|Bilans hebdomadaires|Revisioni settimanali|Revisões semanais|週次レビュー数|주간 리뷰 수|عدد المراجعات الأسبوعية
筹建里程碑按期率|On-time setup milestones|Hitos de apertura a tiempo|Aufbaumeilensteine im Zeitplan|Jalons d’ouverture tenus|Tappe di apertura puntuali|Marcos de implantação no prazo|開設マイルストーンの期限達成率|설립 마일스톤 준수율|مراحل التأسيس في الموعد
资料完整率|Document completeness|Documentación completa|Dokumentenvollständigkeit|Documents complets|Completezza documenti|Completude dos documentos|書類完全率|자료 완전성|اكتمال الوثائق
验收通过率|Acceptance pass rate|Tasa de aceptación|Abnahmequote|Taux de réception validée|Tasso di collaudo superato|Taxa de aceite|検収合格率|인수 검사 통과율|معدل اجتياز القبول
有效排期准点发布率|On-time publishing for valid schedules|Publicación puntual de planes válidos|Pünktlich veröffentlichte gültige Termine|Publications à temps sur les créneaux valides|Pubblicazioni puntuali su pianificazioni valide|Publicações pontuais em agendas válidas|有効な予定の定時投稿率|유효 일정 정시 게시율|النشر في موعد الجداول الصالحة
发布证据完整率|Publication evidence completeness|Evidencia de publicación completa|Vollständige Veröffentlichungsnachweise|Preuves de publication complètes|Completezza prove di pubblicazione|Completude das evidências de publicação|投稿証拠の完全率|게시 증빙 완전성|اكتمال أدلة النشر
账号与素材匹配率|Account and asset match rate|Coincidencia de cuenta y material|Übereinstimmung von Konto und Material|Correspondance compte-contenu|Corrispondenza account e materiali|Correspondência entre conta e material|アカウントと素材の一致率|계정 및 소재 일치율|معدل تطابق الحساب والمواد
异常按时处理率|Issues resolved on time|Incidencias resueltas a tiempo|Rechtzeitig behobene Störungen|Incidents traités à temps|Problemi risolti in tempo|Ocorrências resolvidas no prazo|期限内障害対応率|오류 적시 처리율|معالجة المشكلات في الموعد
系统可用率|System availability|Disponibilidad del sistema|Systemverfügbarkeit|Disponibilité du système|Disponibilità del sistema|Disponibilidade do sistema|システム可用性|시스템 가용률|توفر النظام
修复及时率|On-time fixes|Correcciones a tiempo|Pünktliche Fehlerbehebung|Corrections dans les délais|Correzioni puntuali|Correções no prazo|期限内修復率|적시 수정률|الإصلاحات في الموعد
发布验证率|Deployment verification rate|Tasa de verificación de despliegues|Verifizierte Bereitstellungen|Taux de vérification des déploiements|Tasso di verifica dei rilasci|Taxa de verificação de implantações|リリース検証率|배포 검증률|معدل التحقق من النشر
无未审批变更|No unapproved changes|Sin cambios no aprobados|Keine unfreigegebenen Änderungen|Aucun changement non validé|Nessuna modifica non approvata|Sem alterações não aprovadas|未承認変更なし|미승인 변경 없음|لا تغييرات دون موافقة
费用归集完整率|Expense capture completeness|Registro completo de gastos|Vollständige Kostenerfassung|Saisie complète des dépenses|Rilevazione completa delle spese|Registro completo de despesas|費用計上完全率|비용 집계 완전성|اكتمال تسجيل النفقات
月报准时|Monthly report on time|Informe mensual a tiempo|Monatsbericht pünktlich|Rapport mensuel à temps|Rapporto mensile puntuale|Relatório mensal no prazo|月報の期限遵守|월간 보고 기한 준수|التقرير الشهري في الموعد
预警准确率|Alert accuracy|Precisión de alertas|Warnungsgenauigkeit|Exactitude des alertes|Accuratezza avvisi|Precisão dos alertas|警告精度|경보 정확도|دقة التنبيهات
抽样完成率|Sample audit completion|Finalización de auditorías por muestra|Abschluss der Stichproben|Achèvement des contrôles par sondage|Completamento delle verifiche a campione|Conclusão das auditorias por amostragem|抜取検査完了率|표본 검사 완료율|اكتمال التدقيق بالعينة
百分比按 0–100 输入。|Enter a percentage from 0 to 100.|Introduce un porcentaje de 0 a 100.|Geben Sie einen Prozentwert von 0 bis 100 ein.|Saisissez un pourcentage de 0 à 100.|Inserisci una percentuale da 0 a 100.|Informe um percentual de 0 a 100.|パーセントを 0～100 で入力します。|백분율을 0~100으로 입력하세요.|أدخل نسبة مئوية من 0 إلى 100.
查看 CEO 复盘报告|View CEO review reports|Ver informes para dirección|CEO-Berichte ansehen|Voir les rapports pour la direction|Vedi i report per il CEO|Ver relatórios para o CEO|CEO 向け振り返りを表示|CEO 복기 보고서 보기|عرض تقارير المراجعة للرئيس التنفيذي
CEO 复盘报告|CEO review reports|Informes para dirección|CEO-Berichte|Rapports pour la direction|Report per il CEO|Relatórios para o CEO|CEO 向け振り返り|CEO 복기 보고서|تقارير المراجعة للرئيس التنفيذي
本月暂无已提交复盘。|No reviews submitted this month.|Sin revisiones enviadas este mes.|Diesen Monat wurden keine Rückblicke eingereicht.|Aucun bilan soumis ce mois-ci.|Nessun riesame inviato questo mese.|Nenhuma revisão enviada neste mês.|今月の提出済み振り返りはありません。|이번 달에 제출된 복기 없음.|لم تُرسل أي مراجعات هذا الشهر.
低于 90 分，须复盘|Below 90. Review required.|Menos de 90. Revisión obligatoria.|Unter 90. Rückblick erforderlich.|Moins de 90. Bilan requis.|Sotto 90. Riesame richiesto.|Abaixo de 90. Revisão obrigatória.|90 点未満。振り返りが必要です。|90점 미만. 복기 필요.|أقل من 90. المراجعة مطلوبة.
填写月度复盘|Write monthly review|Redactar revisión mensual|Monatsrückblick verfassen|Rédiger le bilan mensuel|Scrivi il riesame mensile|Redigir revisão mensal|月次振り返りを書く|월간 복기 작성|كتابة المراجعة الشهرية
查看复盘|View review|Ver revisión|Rückblick ansehen|Voir le bilan|Vedi riesame|Ver revisão|振り返りを表示|복기 보기|عرض المراجعة
查看上月改进计划|View last month’s improvement plan|Ver plan de mejora del mes anterior|Verbesserungsplan des Vormonats ansehen|Voir le plan d’amélioration du mois précédent|Vedi il piano di miglioramento del mese precedente|Ver plano de melhoria do mês anterior|前月の改善計画を表示|지난달 개선 계획 보기|عرض خطة تحسين الشهر الماضي
月度自我复盘|Monthly self-review|Autoevaluación mensual|Monatlicher Selbstrückblick|Auto-bilan mensuel|Autovalutazione mensile|Autoavaliação mensal|月次の自己振り返り|월간 자기 복기|المراجعة الذاتية الشهرية
未达成指标|Missed targets|Metas no alcanzadas|Verfehlte Ziele|Objectifs non atteints|Obiettivi mancati|Metas não atingidas|未達成の指標|미달성 지표|الأهداف غير المحققة
未达成因素|Reasons targets were missed|Motivos del incumplimiento|Gründe für verfehlte Ziele|Raisons des écarts|Motivi del mancato raggiungimento|Motivos para as metas não atingidas|未達成の要因|미달성 원인|أسباب عدم تحقيق الأهداف
下月达成计划|Next month’s action plan|Plan de acción del próximo mes|Maßnahmenplan für nächsten Monat|Plan d’action du mois prochain|Piano d’azione per il mese prossimo|Plano de ação do próximo mês|翌月の達成計画|다음 달 달성 계획|خطة عمل الشهر المقبل
成长检查点|Growth checkpoint|Seguimiento del aprendizaje|Termin zur Fortschrittsprüfung|Point de suivi du progrès|Verifica della crescita|Ponto de acompanhamento da evolução|成長の確認項目|성장 점검 항목|نقطة متابعة التطور
核实未达成原因，再填写下月目标、行动、每周节点和改进证据。|Verify the causes, then set next month’s targets, actions, weekly milestones and evidence of improvement.|Verifica las causas y define metas, acciones, hitos semanales y evidencia para el próximo mes.|Ursachen prüfen und Ziele, Maßnahmen, Wochenmeilensteine und Nachweise für nächsten Monat festlegen.|Vérifiez les causes, puis fixez objectifs, actions, jalons hebdomadaires et preuves pour le mois prochain.|Verifica le cause e definisci obiettivi, azioni, tappe settimanali e prove per il mese prossimo.|Verifique as causas e defina metas, ações, marcos semanais e evidências para o próximo mês.|原因を確認し、翌月の目標、対策、週ごとの節目と改善の根拠を記入します。|원인을 확인한 뒤 다음 달 목표, 조치, 주간 일정 및 개선 증빙을 정하세요.|تحقق من الأسباب ثم حدد أهداف الشهر المقبل وإجراءاته ومراحله الأسبوعية وأدلة التحسن.
请 Grok 起草|Ask Grok for a draft|Pedir borrador a Grok|Grok um einen Entwurf bitten|Demander un brouillon à Grok|Chiedi una bozza a Grok|Pedir um rascunho ao Grok|Grok に下書きを依頼|Grok에 초안 요청|اطلب مسودة من Grok
Grok 仅使用汇总考核数值。请核实草稿中的原因假设。|Grok receives aggregate KPI values. Verify any hypothesized causes in the draft.|Grok recibe valores agregados. Verifica las causas hipotéticas del borrador.|Grok erhält aggregierte Kennzahlen. Prüfen Sie die vermuteten Ursachen.|Grok reçoit les valeurs agrégées. Vérifiez les hypothèses du brouillon.|Grok riceve valori aggregati. Verifica le cause ipotizzate nella bozza.|O Grok recebe valores agregados. Verifique as causas sugeridas no rascunho.|Grok は評価の集計値を使用します。下書きの原因仮説を確認してください。|Grok은 집계 지표를 사용합니다. 초안의 원인 가설을 확인하세요.|يتلقى Grok قيم المؤشرات المجمعة. تحقق من الأسباب المفترضة في المسودة.
Grok 尚未配置|Grok is not configured|Grok no está configurado|Grok ist nicht konfiguriert|Grok n’est pas configuré|Grok non è configurato|O Grok não está configurado|Grok は未設定です|Grok이 구성되지 않았습니다|لم يُضبط Grok بعد
Grok 正在起草复盘|Grok is drafting the review|Grok está redactando la revisión|Grok erstellt den Entwurf|Grok rédige le bilan|Grok sta preparando la bozza|O Grok está redigindo a revisão|Grok が下書きを作成中|Grok이 초안을 작성 중입니다|يعد Grok مسودة المراجعة
Grok 未能生成草稿|Grok could not generate a draft|Grok no pudo generar el borrador|Grok konnte keinen Entwurf erstellen|Grok n’a pas pu produire le brouillon|Grok non ha potuto generare una bozza|O Grok não conseguiu gerar o rascunho|Grok が下書きを生成できませんでした|Grok이 초안을 만들지 못했습니다|تعذر على Grok إنشاء المسودة
Grok 已起草复盘|Grok drafted the review|Grok redactó la revisión|Grok hat den Entwurf erstellt|Grok a rédigé le bilan|Grok ha preparato la bozza|O Grok redigiu a revisão|Grok が下書きを作成しました|Grok이 초안을 작성했습니다|أعد Grok مسودة المراجعة
提交复盘给 CEO|Submit review to CEO|Enviar revisión a dirección|Rückblick beim CEO einreichen|Soumettre le bilan à la direction|Invia il riesame al CEO|Enviar revisão ao CEO|振り返りを CEO に提出|CEO에게 복기 제출|أرسل المراجعة إلى الرئيس التنفيذي
复盘已提交给 CEO|Review submitted to CEO|Revisión enviada a dirección|Rückblick beim CEO eingereicht|Bilan soumis à la direction|Riesame inviato al CEO|Revisão enviada ao CEO|振り返りを CEO に提出済み|CEO에게 복기 제출됨|أُرسلت المراجعة للرئيس التنفيذي
标记 CEO 已阅|Mark as read by CEO|Marcar como leído por dirección|Als vom CEO gelesen markieren|Marquer comme lu par la direction|Segna come letto dal CEO|Marcar como lido pelo CEO|CEO 確認済みにする|CEO 열람 처리|وضع علامة القراءة من الرئيس التنفيذي
CEO 已阅复盘|Reviewed by CEO|Leído por dirección|Vom CEO gelesen|Lu par la direction|Letto dal CEO|Lido pelo CEO|CEO 確認済み|CEO 열람 완료|قرأها الرئيس التنفيذي
待 CEO 查阅|Awaiting CEO review|Pendiente de lectura por dirección|CEO-Prüfung ausstehend|En attente de lecture par la direction|In attesa del CEO|Aguardando leitura do CEO|CEO の確認待ち|CEO 열람 대기|بانتظار مراجعة الرئيس التنفيذي
考核已更新，请重新打开复盘|The score changed. Reopen the review.|Cambió la puntuación. Vuelve a abrir la revisión.|Die Punktzahl hat sich geändert. Öffnen Sie den Rückblick erneut.|La note a changé. Rouvrez le bilan.|Il punteggio è cambiato. Riapri il riesame.|A pontuação mudou. Reabra a revisão.|評価が更新されました。振り返りを開き直してください。|평가가 바뀌었습니다. 복기를 다시 여세요.|تغيرت الدرجة. أعد فتح المراجعة.
改进计划月份|Improvement plan month|Mes del plan de mejora|Monat des Verbesserungsplans|Mois du plan d’amélioration|Mese del piano di miglioramento|Mês do plano de melhoria|改善計画の対象月|개선 계획 월|شهر خطة التحسين
`.trim().split('\n').map(line=>line.split('|'));
const translations=new Map(entries.map(row=>[row[0],row]));
let language='zh-CN';
try {
  const saved=localStorage.getItem('trade-hq-language');
  if(Object.hasOwn(languages,saved)) language=saved;
} catch {}
export const getLanguage=()=>language;
export function setLanguage(code) {
  if(!Object.hasOwn(languages,code)) return;
  language=code;
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  try {localStorage.setItem('trade-hq-language',language);} catch {}
}
export function tr(value) {
  return translations.get(value)?.[columns.indexOf(language)] ?? value;
}
export function count(key,value){
  return tr(key).replace('{n}',()=>String(value));
}
export function localError(message) {
  if(message.startsWith('请检查')) return count('请检查字段：{n}',tr(message.slice(3)));
  const translated=tr(message);
  return language!=='zh-CN' && translated===message && /\p{Script=Han}/u.test(message)
    ? tr('服务器处理失败')
    : translated;
}
const textSources=new WeakMap();
const attrSources=new WeakMap();
function phrase(value){
  return value.split(' · ').map(part=>part.replace(/\S(?:[\s\S]*\S)?/u,tr)).join(' · ');
}
export function localize(root) {
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
    const node=walk.currentNode;
    if(!node.nodeValue.trim() || node.parentElement?.closest('#language, [translate="no"]')) continue;
    if(!textSources.has(node)) textSources.set(node,node.nodeValue);
    node.nodeValue=phrase(textSources.get(node));
  }
  for(const element of [root,...root.querySelectorAll('[aria-label], [title]')]){
    if(element.closest('#language, [translate="no"]')) continue;
    let source=attrSources.get(element);
    if(!source){source={};attrSources.set(element,source);}
    for(const attr of ['aria-label','title']){
      const current=element.getAttribute(attr);
      if(!current) continue;
      if(source[attr]?.rendered!==current) source[attr]={original:current};
      source[attr].rendered=phrase(source[attr].original);
      element.setAttribute(attr,source[attr].rendered);
    }
  }
}

