<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Employe; 
use Illuminate\Support\Facades\Hash;   


class EmployeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Employe::create([
            'nom_complet'          => 'مريم الحوضي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الممتازة',
            'num_pension'          => '776388', 
            'telephone'            => '070320078',
            'password'             => Hash::make('776388'),
            'must_change_password' => true,
            'role'                 => 'employe',
        ]);
        Employe::create([
            'nom_complet'          => 'مليكــة بوكشاحـة ',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الممتازة',
            'num_pension'          => '777891', 
            'telephone'            => '061821136',
            'password'             => Hash::make('777891'),
            'must_change_password' => true,
            'role'                 => 'employe',
        ]);
        Employe::create([
            'nom_complet'          => ' عبد اللطيف دهاج',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الممتازة',
            'num_pension'          => '1273245', 
            'telephone'            => '0674929710',
            'password'             => Hash::make('1273245'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'بوشتـى بن الطاهـر',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الممتازة',
            'num_pension'          => '1230253', 
            'telephone'            => '0660256315',
            'password'             => Hash::make('1230253'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'صباح الصادقي العماري',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الممتازة',
            'num_pension'          => '1375369', 
            'telephone'            => '0668038511',
            'password'             => Hash::make('1375369'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'يونس بسي',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الممتازة',
            'num_pension'          => '1230465', 
            'telephone'            => '0667642664',
            'password'             => Hash::make('1230465'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'محمدإكيج',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الممتازة',
            'num_pension'          => '1229695', 
            'telephone'            => '0663596455',
            'password'             => Hash::make('1229695'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'زهور أعرابي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الممتازة',
            'num_pension'          => '846666', 
            'telephone'            => '0662411759',
            'password'             => Hash::make('846666'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'أحمــد الدمغــي',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '846732', 
            'telephone'            => '0667165156',
            'password'             => Hash::make('846732'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'ربيعـة مهـــرار',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1000095', 
            'telephone'            => '0637785264',
            'password'             => Hash::make('1000095'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'أحمــد كـواوري',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1272400', 
            'telephone'            => '0676196670',
            'password'             => Hash::make('1272400'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'هدى الكوش',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1553365', 
            'telephone'            => '0676257175',
            'password'             => Hash::make('1553365'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'عمراوي يوسـف',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1553389', 
            'telephone'            => '0672369711',
            'password'             => Hash::make('1553389'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'مصطفى الوطاجي',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1376252', 
            'telephone'            => '0651603692',
            'password'             => Hash::make('1376252'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'عزيز بنشرع',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1376188', 
            'telephone'            => '0662526360',
            'password'             => Hash::make('1376188'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'أحلام الومغاري',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1554844', 
            'telephone'            => '0611864810',
            'password'             => Hash::make('1554844'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'كوثر الشاوي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1554790', 
            'telephone'            => '0667585265',
            'password'             => Hash::make('1554790'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'أحمـد بنانـي زروال',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1230156', 
            'telephone'            => '0630184618',
            'password'             => Hash::make('1230156'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'محمـد خرتيتــي',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1513789', 
            'telephone'            => '0664950072',
            'password'             => Hash::make('1513789'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'ليلى البحصي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1375651', 
            'telephone'            => '0677539853',
            'password'             => Hash::make('1375651'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'راضية الزاكي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1556023', 
            'telephone'            => '0625074197',
            'password'             => Hash::make('1556023'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'فاتحة قدوري',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1556150', 
            'telephone'            => '0661935884',
            'password'             => Hash::make('1556150'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'طارق الشيحاني',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1556111', 
            'telephone'            => '0671157895',
            'password'             => Hash::make('1556111'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'المهدي الرفيق',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الأولى',
            'num_pension'          => '1555994', 
            'telephone'            => '0668016587',
            'password'             => Hash::make('1555994'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'وفاء بلمغاري',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1556048', 
            'telephone'            => '0600069896',
            'password'             => Hash::make('1556048'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'صفاء أزعاج',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1554787', 
            'telephone'            => '0610228271',
            'password'             => Hash::make('1554787'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'إلهام ربــوح',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1553941', 
            'telephone'            => '0670922687',
            'password'             => Hash::make('1553941'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'وداد العروصــي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1376187', 
            'telephone'            => '0670922687',
            'password'             => Hash::make('1376187'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'نادية أحصاد',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الأولى',
            'num_pension'          => '1554809', 
            'telephone'            => '0665130458',
            'password'             => Hash::make('1554809'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'الزهـور عمرانــي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الممتازة',
            'num_pension'          => '1273045', 
            'telephone'            => '0614143724',
            'password'             => Hash::make('1273045'),
            'must_change_password' => true,
            'role'                 => 'admin',  
        ]);
        Employe::create([
            'nom_complet'          =>'سناء اعسيلة',
            'cadre_actuel'         => 'مهندسة رئيسة من الدرجة الأولى',
            'num_pension'          => '1553438', 
            'telephone'            => '0625450556',
            'password'             => Hash::make('1553438'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'موسى كروم',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1609170', 
            'telephone'            => '0615181485',
            'password'             => Hash::make('1609170'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'سعيدة بنشاوية',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1609202', 
            'telephone'            => '0611236527',
            'password'             => Hash::make('1609202'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);

         Employe::create([
            'nom_complet'          =>'أكرم خلوف',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1407729', 
            'telephone'            => '0700026603',
            'password'             => Hash::make('1407729'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'جهاد العسري',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1610175', 
            'telephone'            => '0673104125',
            'password'             => Hash::make('1610175'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'جيهان بوخنو',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1814995', 
            'telephone'            => '0641070843',
            'password'             => Hash::make('1814995'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'أبو بكـر المنـدري',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '835739', 
            'telephone'            => '0619787070',
            'password'             => Hash::make('835739'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'فاتحـة الغنيمـي ',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1375684', 
            'telephone'            => '0633721439',
            'password'             => Hash::make('1375684'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'نعيمة دريسي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '769382', 
            'telephone'            => '0613745049',
            'password'             => Hash::make('769382'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'مينة هرماش ',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1375652', 
            'telephone'            => '0663036079',
            'password'             => Hash::make('1375652'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'ربيعة مويلـح',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1514046', 
            'telephone'            => '0672681707',
            'password'             => Hash::make('1514046'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'مغنية القنديل',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1375562', 
            'telephone'            => '0610993383',
            'password'             => Hash::make('1375562'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'توفيــق زايـري',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '9093989', 
            'telephone'            => '0622815194',
            'password'             => Hash::make('9093989'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'أيوب فضي',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1815541', 
            'telephone'            => '0643581095',
            'password'             => Hash::make('1815541'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'خالـــد الهيبــة',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1169180', 
            'telephone'            => '0637712081',
            'password'             => Hash::make('1169180'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          =>'كوثر غانم',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1813435', 
            'telephone'            => '0653996106',
            'password'             => Hash::make('1813435'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'نور الديـن لعليـوي',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1272490', 
            'telephone'            => '0673837000',
            'password'             => Hash::make('1272490'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>' العزيزة النوايتي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1055186', 
            'telephone'            => '0667165252',
            'password'             => Hash::make('1055186'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'مراد الشامخ',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1815610', 
            'telephone'            => '0668165350',
            'password'             => Hash::make('1815610'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'التهامي بن يطو',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1610023', 
            'telephone'            => '0663500980',
            'password'             => Hash::make('1610023'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'أنس الطالع',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثانية',
            'num_pension'          => '1815459', 
            'telephone'            => '0766897167',
            'password'             => Hash::make('1815459'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          =>'فاطمة الزهراء اسليطين',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثانية',
            'num_pension'          => '1815273', 
            'telephone'            => '0618985069',
            'password'             => Hash::make('1815273'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'يونس شرق',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الأولى',
            'num_pension'          => '1513759', 
            'telephone'            => '0663019901',
            'password'             => Hash::make('1513759'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'كريمة كراوي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الأولى',
            'num_pension'          => '1514426', 
            'telephone'            => '0660259134',
            'password'             => Hash::make('1514426'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'إحسان مماني',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الأولى',
            'num_pension'          => '1273052', 
            'telephone'            => '0642830788',
            'password'             => Hash::make(''),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'مونيــة المعيــزي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الأولى',
            'num_pension'          => '1169634', 
            'telephone'            => '0664084210',
            'password'             => Hash::make('1169634'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'بوشرى حافيظـي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1554304', 
            'telephone'            => '0534690226',
            'password'             => Hash::make('1554304'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          => 'أمين اهريمش',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثالثة',
            'num_pension'          => '1814493', 
            'telephone'            => '0665988988',
            'password'             => Hash::make('1814493'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          => 'سلمـاء موسطاشـي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1375572', 
            'telephone'            => '0670668512',
            'password'             => Hash::make('1375572'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'عبد الرحيم بوصوف ',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثالثة',
            'num_pension'          => '1609894', 
            'telephone'            => '0700109180',
            'password'             => Hash::make('1609894'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'فاطمة شهرمان',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1610220', 
            'telephone'            => '0652592137',
            'password'             => Hash::make('1610220'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'فاطمة الزهرة دقيش',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1610778', 
            'telephone'            => '0649868145',
            'password'             => Hash::make('1610778'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'مروة اللحية',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1814598', 
            'telephone'            => '0707785871',
            'password'             => Hash::make('1814598'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'عماد طباش',
            'cadre_actuel'         => 'منتدب قضائي من الدرجة الثالثة',
            'num_pension'          => '1814689', 
            'telephone'            => '0673870132',
            'password'             => Hash::make('1814689'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'أمينة بلهواري',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1554207', 
            'telephone'            => '0603481540',
            'password'             => Hash::make('1554207'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'مريم ابن الصغير',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1554318', 
            'telephone'            => '0670668512',
            'password'             => Hash::make('1554318'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'زينب الونسي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '2288803', 
            'telephone'            => '0615260013',
            'password'             => Hash::make('2288803'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'حنان رشيد',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '2288684', 
            'telephone'            => '0662373479',
            'password'             => Hash::make('2288684'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'جهان الحسني',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '2288765', 
            'telephone'            => '0700193213',
            'password'             => Hash::make('2288765'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'نوال الوردي',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1555341', 
            'telephone'            => '0610208479',
            'password'             => Hash::make('1555341'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'لطيفة الحافظ',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1610826', 
            'telephone'            => '0679431403',
            'password'             => Hash::make('1610826'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'نادية العماري',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1555251', 
            'telephone'            => '0699778187',
            'password'             => Hash::make('1555251'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'هجر لعوين',
            'cadre_actuel'         => 'منتدبة قضائية من الدرجة الثالثة',
            'num_pension'          => '1815188', 
            'telephone'            => '0600516495',
            'password'             => Hash::make('1815188'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'سعيـد بريكـــي',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الثانية',
            'num_pension'          => '1169485', 
            'telephone'            => '0603648019',
            'password'             => Hash::make('1169485'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => ' عائشــة المنصـوري',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الأولى',
            'num_pension'          => '1230618', 
            'telephone'            => '0658873193',
            'password'             => Hash::make('1230618'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => ' نـوال اوحسيـن',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثانية',
            'num_pension'          => '1514407', 
            'telephone'            => '0619173859',
            'password'             => Hash::make('1514407'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'الحسين مزيان',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الثانية',
            'num_pension'          => '1609401', 
            'telephone'            => '0600062553',
            'password'             => Hash::make('1609401'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'السعدية لفقراوي ',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثانية',
            'num_pension'          => '1375490', 
            'telephone'            => '0676108390',
            'password'             => Hash::make('1375490'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'لبنى هديدي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثانية',
            'num_pension'          => '1609872', 
            'telephone'            => '0690676508',
            'password'             => Hash::make('1609872'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'ياسين لغزاوي',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الثانية',
            'num_pension'          => '1555482', 
            'telephone'            => '0600060976',
            'password'             => Hash::make('1555482'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'صباح ديواني',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثانية',
            'num_pension'          => '1230667', 
            'telephone'            => '066140684',
            'password'             => Hash::make('1230667'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'عبد العزيز بوعمر',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الثالثة',
            'num_pension'          => '76117', 
            'telephone'            => '0616729463',
            'password'             => Hash::make('76117'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'رؤى فوزي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1814526', 
            'telephone'            => '0762739283',
            'password'             => Hash::make('1814526'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'سعيد العلوشي',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الثانية',
            'num_pension'          => '1375569', 
            'telephone'            => '0613576926',
            'password'             => Hash::make('1375569'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          => 'غـزلان النجاتــي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1375631', 
            'telephone'            => '0650885807',
            'password'             => Hash::make('1375631'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          => 'هدى الطنجــاوي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1375633', 
            'telephone'            => '0641885987',
            'password'             => Hash::make('1375633'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'زينب عرام',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1815651', 
            'telephone'            => '0604482959',
            'password'             => Hash::make('1815651'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'حسناء اليازيدي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1554282', 
            'telephone'            => '0629994309',
            'password'             => Hash::make('1554282'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'سميرة العبودي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1001281', 
            'telephone'            => '0613571303',
            'password'             => Hash::make('1001281'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'حنان لمحمدي',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '2289237', 
            'telephone'            => '0667717964',
            'password'             => Hash::make('2289237'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'سكينة الحداد',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '2289303', 
            'telephone'            => '695393071',
            'password'             => Hash::make('2289303'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'إلهام طويل',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '2289487', 
            'telephone'            => '0607086503',
            'password'             => Hash::make('2289487'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'هودة البدري',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1610839', 
            'telephone'            => '0689492595',
            'password'             => Hash::make('1610839'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'سلمى شهيد',
            'cadre_actuel'         => 'محررة قضائية من الدرجة الثالثة',
            'num_pension'          => '1610855', 
            'telephone'            => '0666373242',
            'password'             => Hash::make('1610855'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'محمد حمداش',
            'cadre_actuel'         => 'محرر قضائي من الدرجة الرابعة',
            'num_pension'          => '1610314', 
            'telephone'            => '0606106649',
            'password'             => Hash::make('1610314'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
         Employe::create([
            'nom_complet'          => 'سعـاد الوافـــي',
            'cadre_actuel'         => 'كاتبة الضبط من الدرجة الثانية',
            'num_pension'          => '1230313', 
            'telephone'            => '0607519654',
            'password'             => Hash::make('1230313'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'حسـنـاء ابريطل',
            'cadre_actuel'         => 'كاتبة الضبط من الدرجة الثانية',
            'num_pension'          => '1054864', 
            'telephone'            => '0666606864',
            'password'             => Hash::make('1054864'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'صبــاح بنجيلالـي',
            'cadre_actuel'         => 'كاتبة الضبط من الدرجة الثانية',
            'num_pension'          => '350547', 
            'telephone'            => '0659894313',
            'password'             => Hash::make('350547'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'حفيظــة بحلــو',
            'cadre_actuel'         => 'كاتبة الضبط من الدرجة الثانية',
            'num_pension'          => '1169129', 
            'telephone'            => '0672430317',
            'password'             => Hash::make('1169129'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'محمــد المسفــي',
            'cadre_actuel'         => 'كاتب الضبط من الدرجة الثالثة',
            'num_pension'          => '065952', 
            'telephone'            => '0665162167',
            'password'             => Hash::make('065952'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'ميمــون قبــوش',
            'cadre_actuel'         => 'كاتب الضبط من الدرجة الثالثة ',
            'num_pension'          => '219863', 
            'telephone'            => '0664060317',
            'password'             => Hash::make('219863'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => ' مصطفـى النقــاص',
            'cadre_actuel'         => 'كاتب الضبط من الدرجة الثالثة',
            'num_pension'          => '397101', 
            'telephone'            => '0666066921',
            'password'             => Hash::make('397101'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'الصديــق بــاري',
            'cadre_actuel'         => 'كاتب الضبط من الدرجة الثالثة ',
            'num_pension'          => '1055054', 
            'telephone'            => '0642662494',
            'password'             => Hash::make('1055054'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'أسيــة بلفقيـــه',
            'cadre_actuel'         => 'كاتبة الضبط من الدرجة الثالثة ',
            'num_pension'          => '1168909', 
            'telephone'            => '0672623345',
            'password'             => Hash::make('1168909'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'عبـد الإله موطـون',
            'cadre_actuel'         => 'كاتب الضبط من الدرجة الثالثة ',
            'num_pension'          => '394249', 
            'telephone'            => '0618730085',
            'password'             => Hash::make('394249'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'يوسف واصف',
            'cadre_actuel'         => 'ضابط مربي ممتاز',
            'num_pension'          => '789226', 
            'telephone'            => '0637053410',
            'password'             => Hash::make('789226'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'نزهة طاوسي',
            'cadre_actuel'         => 'محررة من الدرجة الثانية',
            'num_pension'          => '1519125', 
            'telephone'            => '0618737711',
            'password'             => Hash::make('1519125'),
            'must_change_password' => true,
            'role'                 => 'employe',  
        ]);
        Employe::create([
            'nom_complet'          => 'أميمة البهالي',
            'cadre_actuel'         => 'محررة من الدرجة الثانية',
            'num_pension'          => '890123',
            'telephone'            => '0618737711',
            'password'             => Hash::make('890123'),
            'must_change_password' => true,
            'role'                 => 'admin'
        ]);
        Employe::create([
            'nom_complet'          => 'غزلان المسعودي',
            'cadre_actuel'         => 'محررة من الدرجة الثانية',
            'num_pension'          => '1234567',
            'telephone'            => '0618737711',
            'password'             => Hash::make('1234567'),
            'must_change_password' => true,
            'role'                 => 'employe'
        ]);







        






        
       

    }
}
