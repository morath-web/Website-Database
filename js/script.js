
/* ==============================
   DATA MATERI PEMBELAJARAN
============================== */

const materials = {

    // 1. PENGERTIAN DATABASE
    database: {
        title: "Pengertian Database",
        content: `

        <h3>1. Pengertian Database</h3>

        <p>
            Database atau basis data adalah kumpulan data yang disimpan
            secara sistematis dan terorganisasi di dalam komputer sehingga
            data tersebut dapat dikelola, diakses, dicari, diperbarui,
            dan dihapus dengan mudah sesuai kebutuhan.
        </p>

        <p>
            Database digunakan untuk menyimpan berbagai informasi yang
            saling berhubungan. Data yang tersimpan dapat berupa teks,
            angka, tanggal, gambar, dokumen, maupun informasi lainnya.
            Dengan adanya database, pengguna tidak perlu menyimpan
            data secara terpisah karena semuanya dapat dikelola dalam
            satu sistem penyimpanan yang terstruktur.
        </p>

        <p>
            Dalam dunia teknologi informasi, database menjadi bagian
            penting dalam pembuatan aplikasi dan website. Hampir semua
            aplikasi yang membutuhkan penyimpanan informasi menggunakan
            database, seperti aplikasi sekolah, toko online, perbankan,
            rumah sakit, dan sistem administrasi.
        </p>

        <div class="example-box">
            <h4>Contoh Sederhana</h4>
            <p>
                Sebuah sekolah memiliki banyak siswa. Setiap siswa
                mempunyai data seperti NIS, nama, alamat, kelas,
                tempat tanggal lahir, dan nomor telepon.
            </p>
            <p>
                Seluruh informasi tersebut dapat disimpan dalam
                sebuah database sekolah sehingga pihak sekolah
                dapat mencari dan mengelola data siswa dengan mudah.
            </p>
        </div>

        <h3>2. Tujuan Database</h3>

        <p>
            Database dibuat untuk membantu proses penyimpanan dan
            pengelolaan data agar lebih efektif dan terorganisasi.
            Berikut beberapa tujuan penggunaan database:
        </p>

        <ol>
            <li>
                <strong>Menyimpan data secara terstruktur.</strong>
                Data disimpan dengan susunan yang jelas sehingga
                lebih mudah dipahami dan dikelola.
            </li>
            <li>
                <strong>Mempermudah pencarian data.</strong>
                Pengguna dapat menemukan informasi tertentu
                tanpa harus mencari satu per satu secara manual.
            </li>
            <li>
                <strong>Mengurangi duplikasi data.</strong>
                Database membantu mengurangi penyimpanan data
                yang sama secara berulang.
            </li>
            <li>
                <strong>Mempermudah pembaruan data.</strong>
                Informasi dapat ditambah, diubah, atau dihapus
                sesuai kebutuhan.
            </li>
            <li>
                <strong>Menjaga keamanan data.</strong>
                Akses terhadap data dapat diatur berdasarkan
                hak akses pengguna.
            </li>
            <li>
                <strong>Mendukung pengambilan keputusan.</strong>
                Data yang tersimpan dapat digunakan untuk
                menghasilkan laporan dan informasi.
            </li>
        </ol>

        <h3>3. Fungsi Database</h3>

        <p>
            Database memiliki beberapa fungsi penting dalam
            pengelolaan informasi, antara lain:
        </p>

        <ul>
            <li>
                Sebagai tempat penyimpanan data dalam jumlah
                kecil maupun besar.
            </li>
            <li>
                Mengelola data agar tersusun dengan rapi
                dan sistematis.
            </li>
            <li>
                Menyediakan informasi yang dibutuhkan
                oleh pengguna aplikasi.
            </li>
            <li>
                Memungkinkan beberapa pengguna mengakses
                data sesuai hak aksesnya.
            </li>
            <li>
                Menjaga konsistensi dan keutuhan data.
            </li>
            <li>
                Membantu proses pembuatan laporan berdasarkan
                data yang tersimpan.
            </li>
        </ul>

        <h3>4. Manfaat Database</h3>

        <p>
            Penggunaan database memberikan banyak manfaat,
            terutama dalam kegiatan yang melibatkan pengolahan
            informasi dalam jumlah besar.
        </p>

        <ol>
            <li>
                <strong>Efisiensi waktu:</strong>
                Proses pencarian dan pengolahan data menjadi
                lebih cepat.
            </li>
            <li>
                <strong>Penghematan ruang penyimpanan:</strong>
                Data dapat disimpan secara terorganisasi
                tanpa harus membuat banyak dokumen terpisah.
            </li>
            <li>
                <strong>Meningkatkan akurasi:</strong>
                Pengelolaan data yang baik dapat mengurangi
                kesalahan pencatatan.
            </li>
            <li>
                <strong>Mempermudah berbagi informasi:</strong>
                Data dapat digunakan oleh beberapa bagian
                dalam suatu organisasi sesuai kewenangannya.
            </li>
            <li>
                <strong>Mempermudah pencadangan:</strong>
                Data dapat dicadangkan (backup) untuk
                mengurangi risiko kehilangan informasi.
            </li>
            <li>
                <strong>Meningkatkan keamanan:</strong>
                Pengguna dapat diberikan hak akses yang berbeda
                untuk melindungi informasi penting.
            </li>
        </ol>

        <h3>5. Karakteristik Database</h3>

        <p>
            Database memiliki beberapa karakteristik yang
            membedakannya dari penyimpanan data biasa.
        </p>

        <ul>
            <li>
                <strong>Terstruktur:</strong> Data memiliki
                susunan dan format yang jelas.
            </li>
            <li>
                <strong>Saling berhubungan:</strong> Data dapat
                memiliki hubungan dengan data lainnya.
            </li>
            <li>
                <strong>Dapat diakses:</strong> Informasi dapat
                dicari dan digunakan melalui sistem tertentu.
            </li>
            <li>
                <strong>Memiliki keamanan:</strong> Akses data
                dapat dibatasi berdasarkan hak pengguna.
            </li>
            <li>
                <strong>Dapat diperbarui:</strong> Data bisa
                ditambah, diubah, dan dihapus.
            </li>
            <li>
                <strong>Memiliki integritas:</strong> Data
                dijaga agar tetap benar dan konsisten.
            </li>
        </ul>

        <h3>6. Komponen Database</h3>

        <p>
            Dalam penerapannya, database terdiri dari beberapa
            komponen yang saling mendukung.
        </p>

        <h4>a. Data</h4>
        <p>
            Data merupakan informasi yang disimpan dalam database,
            misalnya nama siswa, nomor induk, alamat, dan nilai.
        </p>

        <h4>b. Hardware (Perangkat Keras)</h4>
        <p>
            Hardware merupakan perangkat fisik yang digunakan
            untuk menjalankan dan menyimpan database, seperti
            komputer, server, hard disk, dan perangkat jaringan.
        </p>

        <h4>c. Software (Perangkat Lunak)</h4>
        <p>
            Software merupakan program yang digunakan untuk
            mengelola database. Contohnya MySQL, PostgreSQL,
            Microsoft SQL Server, dan Oracle Database.
        </p>

        <h4>d. Database Administrator (DBA)</h4>
        <p>
            DBA adalah orang yang bertanggung jawab mengelola,
            memelihara, mengamankan, dan memastikan database
            berjalan dengan baik.
        </p>

        <h4>e. Pengguna (User)</h4>
        <p>
            User merupakan orang yang menggunakan database
            untuk mencari, memasukkan, mengubah, atau melihat data.
        </p>

        <h4>f. Prosedur</h4>
        <p>
            Prosedur merupakan aturan atau langkah-langkah
            yang digunakan dalam mengoperasikan dan mengelola
            database.
        </p>

        <h3>7. Jenis-Jenis Database</h3>

        <p>
            Database memiliki beberapa jenis berdasarkan cara
            penyimpanan dan pengorganisasian datanya.
        </p>

        <h4>a. Database Relasional</h4>
        <p>
            Database relasional menyimpan data dalam bentuk
            tabel yang terdiri dari baris dan kolom. Antar tabel
            dapat dihubungkan menggunakan primary key dan foreign key.
        </p>
        <p>
            Contoh: MySQL, PostgreSQL, dan Oracle Database.
        </p>

        <h4>b. Database Hierarkis</h4>
        <p>
            Database hierarkis menyimpan data menggunakan
            struktur seperti pohon (tree), yaitu hubungan
            antara data induk (parent) dan data anak (child).
        </p>

        <h4>c. Database Jaringan</h4>
        <p>
            Database jaringan memungkinkan satu data memiliki
            hubungan dengan beberapa data lainnya sehingga
            membentuk struktur jaringan.
        </p>

        <h4>d. Database NoSQL</h4>
        <p>
            Database NoSQL digunakan untuk menyimpan data
            dengan struktur yang lebih fleksibel dan tidak
            selalu menggunakan tabel relasional.
        </p>
        <p>
            Contoh: MongoDB, Redis, dan Cassandra.
        </p>

        <h3>8. Contoh Penerapan Database dalam Kehidupan</h3>

        <div class="table-wrapper">
            <table>
                <tr>
                    <th>Bidang</th>
                    <th>Penggunaan Database</th>
                </tr>
                <tr>
                    <td>Pendidikan</td>
                    <td>Menyimpan data siswa, guru, nilai, dan jadwal.</td>
                </tr>
                <tr>
                    <td>Kesehatan</td>
                    <td>Menyimpan data pasien, dokter, dan rekam medis.</td>
                </tr>
                <tr>
                    <td>Perbankan</td>
                    <td>Mengelola data nasabah dan transaksi.</td>
                </tr>
                <tr>
                    <td>E-Commerce</td>
                    <td>Menyimpan produk, pelanggan, dan pesanan.</td>
                </tr>
                <tr>
                    <td>Perpustakaan</td>
                    <td>Mengelola data buku dan peminjaman.</td>
                </tr>
            </table>
        </div>

        <h3>9. Contoh Database Sederhana</h3>

        <p>
            Misalnya kita ingin membuat database sekolah
            dengan nama <strong>db_sekolah</strong>.
            Di dalamnya terdapat tabel siswa yang digunakan
            untuk menyimpan informasi siswa.
        </p>

        <div class="code-example">
CREATE DATABASE db_sekolah;

USE db_sekolah;

CREATE TABLE siswa (
    id INT PRIMARY KEY,
    nama VARCHAR(100),
    kelas VARCHAR(20),
    alamat TEXT
);
        </div>

        <p>
            Keterangan:
        </p>

        <ul>
            <li><strong>CREATE DATABASE:</strong> Membuat database baru.</li>
            <li><strong>USE:</strong> Memilih database yang akan digunakan.</li>
            <li><strong>CREATE TABLE:</strong> Membuat tabel baru.</li>
            <li><strong>INT:</strong> Tipe data bilangan bulat.</li>
            <li><strong>VARCHAR:</strong> Tipe data teks dengan panjang tertentu.</li>
            <li><strong>TEXT:</strong> Tipe data untuk teks.</li>
            <li><strong>PRIMARY KEY:</strong> Penanda unik untuk setiap data.</li>
        </ul>

        <h3>10. Kesimpulan</h3>

        <div class="conclusion">
            <p>
                Database adalah kumpulan data yang disusun secara
                sistematis dan digunakan untuk menyimpan serta
                mengelola informasi secara terstruktur.
            </p>
            <p>
                Database sangat penting dalam pengembangan
                perangkat lunak karena membantu proses penyimpanan,
                pencarian, pengubahan, dan penghapusan data.
            </p>
            <p>
                Sebagai siswa Rekayasa Perangkat Lunak,
                memahami konsep database merupakan dasar
                penting sebelum mempelajari SQL dan membuat
                aplikasi yang membutuhkan penyimpanan data.
            </p>
        </div>

        `
    },

    // 2. DBMS
    dbms: {
        title: "Database Management System (DBMS)",
        content: `

        <h3>1. Pengertian DBMS</h3>

        <p>
            Database Management System (DBMS) adalah perangkat
            lunak yang digunakan untuk membuat, menyimpan,
            mengatur, mengelola, dan mengakses database.
        </p>

        <p>
            DBMS menjadi penghubung antara pengguna atau aplikasi
            dengan database sehingga pengelolaan data dapat
            dilakukan dengan lebih mudah.
        </p>

        <div class="example-box">
            <h4>Contoh</h4>
            <p>
                Ketika admin sekolah menambahkan data siswa
                melalui aplikasi, DBMS membantu menyimpan
                informasi tersebut ke dalam database.
            </p>
        </div>

        <h3>2. Fungsi DBMS</h3>

        <ul>
            <li>Membuat dan mengelola database.</li>
            <li>Menyimpan serta mengambil data.</li>
            <li>Mengubah dan menghapus data.</li>
            <li>Mengatur hak akses pengguna.</li>
            <li>Menjaga keamanan dan integritas data.</li>
            <li>Mendukung proses backup dan pemulihan data.</li>
        </ul>

        <h3>3. Contoh Software DBMS</h3>

        <ul>
            <li><strong>MySQL:</strong> DBMS relasional yang banyak digunakan untuk website.</li>
            <li><strong>PostgreSQL:</strong> DBMS relasional dengan fitur yang lengkap.</li>
            <li><strong>Oracle Database:</strong> DBMS yang banyak digunakan pada sistem perusahaan.</li>
            <li><strong>Microsoft SQL Server:</strong> DBMS dari Microsoft.</li>
            <li><strong>MongoDB:</strong> DBMS NoSQL berbasis dokumen.</li>
        </ul>

        <h3>4. Perbedaan Database dan DBMS</h3>

        <div class="table-wrapper">
            <table>
                <tr>
                    <th>Database</th>
                    <th>DBMS</th>
                </tr>
                <tr>
                    <td>Kumpulan data yang tersimpan.</td>
                    <td>Perangkat lunak pengelola data.</td>
                </tr>
                <tr>
                    <td>Berisi informasi.</td>
                    <td>Mengelola informasi.</td>
                </tr>
                <tr>
                    <td>Contoh: db_sekolah.</td>
                    <td>Contoh: MySQL.</td>
                </tr>
            </table>
        </div>

        <h3>5. Kesimpulan</h3>

        <div class="conclusion">
            DBMS merupakan perangkat lunak yang membantu
            pengguna mengelola database secara efektif,
            terstruktur, dan aman.
        </div>

        `
    },

    // 3. TABEL, FIELD, DAN RECORD
    tabel: {
        title: "Tabel, Field, dan Record",
        content: `

        <h3>1. Pengertian Tabel</h3>

        <p>
            Tabel adalah tempat penyimpanan data dalam database
            yang disusun berdasarkan baris dan kolom.
            Setiap tabel biasanya digunakan untuk menyimpan
            data dengan kategori tertentu.
        </p>

        <h3>2. Pengertian Field</h3>

        <p>
            Field adalah kolom dalam tabel yang menunjukkan
            jenis informasi yang disimpan.
            Contohnya adalah id, nama, kelas, dan alamat.
        </p>

        <h3>3. Pengertian Record</h3>

        <p>
            Record adalah baris dalam tabel yang berisi
            sekumpulan informasi mengenai satu objek atau entitas.
        </p>

        <div class="example-box">
            <h4>Contoh Tabel Siswa</h4>

            <div class="table-wrapper">
                <table>
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Kelas</th>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td>Andi</td>
                        <td>XI RPL</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Sinta</td>
                        <td>XI RPL</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Budi</td>
                        <td>XI RPL</td>
                    </tr>
                </table>
            </div>

            <p>
                <strong>Field:</strong> ID, Nama, dan Kelas.
            </p>
            <p>
                <strong>Record:</strong> Setiap baris data Andi,
                Sinta, dan Budi.
            </p>
            <p>
                <strong>Tabel:</strong> Seluruh kumpulan data siswa.
            </p>
        </div>

        <h3>4. Primary Key</h3>

        <p>
            Primary Key adalah field yang digunakan sebagai
            identitas unik untuk setiap record dalam tabel.
            Nilai primary key tidak boleh sama dan tidak boleh NULL.
        </p>

        <h3>5. Contoh Pembuatan Tabel</h3>

        <div class="code-example">
CREATE TABLE siswa (
    id INT PRIMARY KEY,
    nama VARCHAR(100),
    kelas VARCHAR(20)
);
        </div>

        <h3>6. Kesimpulan</h3>

        <div class="conclusion">
            Tabel, field, dan record merupakan tiga bagian
            penting dalam database relasional. Ketiganya
            digunakan untuk menyusun dan menyimpan data
            agar mudah dikelola.
        </div>

        `
    },

    // 4. DASAR SQL
    sql: {
        title: "Dasar-Dasar SQL",
        content: `

        <h3>1. Pengertian SQL</h3>

        <p>
            SQL (Structured Query Language) adalah bahasa
            yang digunakan untuk berkomunikasi dengan
            database relasional. SQL digunakan untuk membuat
            database, mengelola tabel, serta mengambil dan
            memanipulasi data.
        </p>

        <h3>2. Fungsi SQL</h3>

        <ul>
            <li>Membuat database dan tabel.</li>
            <li>Menambahkan data baru.</li>
            <li>Menampilkan data dari tabel.</li>
            <li>Mengubah data yang sudah tersimpan.</li>
            <li>Menghapus data yang tidak diperlukan.</li>
        </ul>

        <h3>3. Perintah Dasar SQL</h3>

        <h4>a. CREATE DATABASE</h4>
        <p>Digunakan untuk membuat database baru.</p>
        <div class="code-example">
CREATE DATABASE db_sekolah;
        </div>

        <h4>b. CREATE TABLE</h4>
        <p>Digunakan untuk membuat tabel.</p>
        <div class="code-example">
CREATE TABLE siswa (
    id INT PRIMARY KEY,
    nama VARCHAR(100)
);
        </div>

        <h4>c. INSERT INTO</h4>
        <p>Digunakan untuk menambahkan data.</p>
        <div class="code-example">
INSERT INTO siswa (id, nama)
VALUES (1, 'Andi');
        </div>

        <h4>d. SELECT</h4>
        <p>Digunakan untuk menampilkan data.</p>
        <div class="code-example">
SELECT * FROM siswa;
        </div>

        <h4>e. UPDATE</h4>
        <p>Digunakan untuk mengubah data.</p>
        <div class="code-example">
UPDATE siswa
SET nama = 'Budi'
WHERE id = 1;
        </div>

        <h4>f. DELETE</h4>
        <p>Digunakan untuk menghapus data.</p>
        <div class="code-example">
DELETE FROM siswa
WHERE id = 1;
        </div>

        <h3>4. Kelompok Perintah SQL</h3>

        <ul>
            <li><strong>DDL:</strong> Mengatur struktur database, seperti CREATE, ALTER, dan DROP.</li>
            <li><strong>DML:</strong> Memanipulasi data, seperti INSERT, UPDATE, dan DELETE.</li>
            <li><strong>DQL:</strong> Mengambil data, seperti SELECT.</li>
            <li><strong>DCL:</strong> Mengatur hak akses, seperti GRANT dan REVOKE.</li>
            <li><strong>TCL:</strong> Mengelola transaksi, seperti COMMIT dan ROLLBACK.</li>
        </ul>

        <h3>5. Kesimpulan</h3>

        <div class="conclusion">
            SQL merupakan bahasa penting dalam pengelolaan
            database relasional. Dengan SQL, pengguna dapat
            membuat struktur database dan melakukan operasi
            terhadap data dengan mudah.
        </div>

        `
    },

    // 5. RELASI ANTAR TABEL
    relasi: {
        title: "Relasi Antar Tabel",
        content: `

        <h3>1. Pengertian Relasi Antar Tabel</h3>

        <p>
            Relasi antar tabel adalah hubungan yang menghubungkan
            satu tabel dengan tabel lainnya dalam database.
            Relasi digunakan agar data yang saling berhubungan
            dapat dikelola secara terstruktur.
        </p>

        <h3>2. Jenis-Jenis Relasi</h3>

        <h4>a. One to One (1:1)</h4>
        <p>
            Satu record pada tabel pertama berhubungan
            dengan satu record pada tabel kedua.
        </p>

        <h4>b. One to Many (1:N)</h4>
        <p>
            Satu record pada tabel pertama dapat berhubungan
            dengan banyak record pada tabel kedua.
        </p>

        <h4>c. Many to Many (M:N)</h4>
        <p>
            Banyak record pada tabel pertama dapat berhubungan
            dengan banyak record pada tabel kedua. Relasi ini
            biasanya menggunakan tabel penghubung.
        </p>

        <h3>3. Primary Key dan Foreign Key</h3>

        <p>
            <strong>Primary Key</strong> adalah kolom yang
            menjadi identitas unik suatu record.
        </p>

        <p>
            <strong>Foreign Key</strong> adalah kolom yang
            digunakan untuk menghubungkan suatu tabel dengan
            primary key pada tabel lain.
        </p>

        <div class="example-box">
            <h4>Contoh Relasi</h4>

            <p>Tabel siswa:</p>
            <div class="table-wrapper">
                <table>
                    <tr>
                        <th>id_siswa</th>
                        <th>nama</th>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td>Andi</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Sinta</td>
                    </tr>
                </table>
            </div>

            <p>Tabel nilai:</p>
            <div class="table-wrapper">
                <table>
                    <tr>
                        <th>id_nilai</th>
                        <th>id_siswa</th>
                        <th>nilai</th>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td>1</td>
                        <td>90</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>1</td>
                        <td>85</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>2</td>
                        <td>95</td>
                    </tr>
                </table>
            </div>

            <p>
                Pada contoh tersebut, id_siswa dalam tabel
                nilai merupakan foreign key yang mengacu
                pada id_siswa dalam tabel siswa.
            </p>
        </div>

        <h3>4. Contoh SQL Relasi</h3>

        <div class="code-example">
CREATE TABLE nilai (
    id_nilai INT PRIMARY KEY,
    id_siswa INT,
    nilai INT,
    FOREIGN KEY (id_siswa)
    REFERENCES siswa(id_siswa)
);
        </div>

        <h3>5. Kesimpulan</h3>

        <div class="conclusion">
            Relasi antar tabel digunakan untuk menghubungkan
            data yang saling berkaitan. Dengan adanya relasi,
            database menjadi lebih terstruktur dan mengurangi
            pengulangan data.
        </div>

        `
    },

    // 6. NORMALISASI DATABASE
    normalisasi: {
        title: "Normalisasi Database",
        content: `

        <h3>1. Pengertian Normalisasi</h3>

        <p>
            Normalisasi database adalah proses mengorganisasi
            data ke dalam beberapa tabel berdasarkan aturan
            tertentu untuk mengurangi duplikasi dan menjaga
            konsistensi data.
        </p>

        <h3>2. Tujuan Normalisasi</h3>

        <ul>
            <li>Mengurangi pengulangan data.</li>
            <li>Mencegah kesalahan saat mengubah data.</li>
            <li>Menjaga konsistensi informasi.</li>
            <li>Membuat struktur tabel lebih terorganisasi.</li>
            <li>Mempermudah pengelolaan database.</li>
        </ul>

        <h3>3. Bentuk Normalisasi</h3>

        <h4>a. First Normal Form (1NF)</h4>
        <p>
            Tabel harus memiliki nilai yang bersifat atomik,
            artinya setiap kolom hanya menyimpan satu nilai
            dalam setiap record.
        </p>

        <h4>b. Second Normal Form (2NF)</h4>
        <p>
            Tabel harus memenuhi 1NF dan setiap atribut
            non-key harus bergantung sepenuhnya pada
            keseluruhan primary key.
        </p>

        <h4>c. Third Normal Form (3NF)</h4>
        <p>
            Tabel harus memenuhi 2NF dan tidak memiliki
            ketergantungan transitif pada atribut non-key.
        </p>

        <h3>4. Contoh Sederhana Normalisasi</h3>

        <p>
            Misalnya sebuah tabel menyimpan data siswa
            dan nama jurusan secara berulang.
        </p>

        <div class="table-wrapper">
            <table>
                <tr>
                    <th>ID</th>
                    <th>Nama</th>
                    <th>Jurusan</th>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Andi</td>
                    <td>RPL</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>Sinta</td>
                    <td>RPL</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>Budi</td>
                    <td>TKJ</td>
                </tr>
            </table>
        </div>

        <p>
            Data jurusan dapat dipisahkan ke tabel tersendiri
            sehingga informasi jurusan tidak perlu ditulis
            berulang kali.
        </p>

        <h3>5. Kesimpulan</h3>

        <div class="conclusion">
            Normalisasi membantu menyusun database agar
            lebih rapi, mengurangi duplikasi, serta menjaga
            konsistensi data. Bentuk normalisasi yang
            umum dipelajari adalah 1NF, 2NF, dan 3NF.
        </div>

        `
    }

};


/* ==============================
   ELEMENT HTML
============================== */

const searchInput = document.getElementById("searchInput");
const materialGrid = document.getElementById("materialGrid");
const materialCards = document.querySelectorAll(".material-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

const closeModal = document.getElementById("closeModal");
const doneButton = document.getElementById("doneButton");

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

let activeFilter = "all";


/* ==============================
   TAHUN FOOTER
============================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==============================
   FILTER DAN PENCARIAN MATERI
============================== */

function filterMaterials() {

    const keyword = searchInput.value
        .toLowerCase()
        .trim();

    let visibleCount = 0;

    materialCards.forEach(card => {

        const category = card.dataset.category;

        const title = card.querySelector("h3")
            .textContent.toLowerCase();

        const description = card.querySelector("p")
            .textContent.toLowerCase();

        const searchData = (
            card.dataset.search +
            " " +
            title +
            " " +
            description
        ).toLowerCase();

        const categoryMatch =
            activeFilter === "all" ||
            category === activeFilter;

        const searchMatch =
            searchData.includes(keyword);

        if (categoryMatch && searchMatch) {

            card.style.display = "flex";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    emptyState.hidden = visibleCount !== 0;
}


// Pencarian secara langsung
searchInput.addEventListener("input", filterMaterials);


// Filter kategori
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        filterMaterials();

    });

});


/* ==============================
   MEMBUKA MODAL MATERI
============================== */

function openMaterial(topic) {

    const material = materials[topic];

    if (!material) {
        return;
    }

    modalTitle.textContent = material.title;

    modalBody.innerHTML = material.content;

    modal.classList.add("show");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeModal.focus();

}


// Tombol Pelajari Materi
document.querySelectorAll(".read-btn").forEach(button => {

    button.addEventListener("click", () => {

        const topic = button.dataset.topic;

        openMaterial(topic);

    });

});


/* ==============================
   MENUTUP MODAL
============================== */

function hideModal() {

    modal.classList.remove("show");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Tombol X
closeModal.addEventListener("click", hideModal);


// Tombol selesai membaca
doneButton.addEventListener("click", hideModal);


// Klik area luar modal
modal.addEventListener("click", event => {

    if (event.target === modal) {
        hideModal();
    }

});


// Menutup modal dengan tombol ESC
document.addEventListener("keydown", event => {

    if (event.key === "Escape" && modal.classList.contains("show")) {
        hideModal();
    }

});


/* ==============================
   MENU RESPONSIVE / HAMBURGER
============================== */

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Menutup menu setelah link diklik
navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* ==============================
   SELESAI
============================== */

console.log("DBLearn berhasil dijalankan!");
